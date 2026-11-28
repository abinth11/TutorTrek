import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { getIndividualCourse } from "../../../api/endpoints/course/course";
import { toast } from "react-toastify";
import { CourseInterface } from "../../../types/course";
import { formatToINR } from "../../../utils/helpers";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { BiVideo } from "react-icons/bi";
import { IoBookSharp } from "react-icons/io5";
import useApiData from "../../../hooks/useApiCall";
import { getLessonsByCourse } from "../../../api/endpoints/course/lesson";
import { useDispatch, useSelector } from "react-redux";
import { setCourse } from "../../../redux/reducers/courseSlice";
import { selectStudentId } from "../../../redux/reducers/studentSlice";
import { MdDone } from "react-icons/md";
import PaymentConfirmationModal from "./payment-confirmation-modal";
import { selectIsLoggedIn } from "../../../redux/reducers/authSlice";
import LoginConfirmation from "../../common/login-confirmation-modal";
import ViewCourseShimmer from "components/shimmer/view-course-shimmer";

const ViewCourseStudent: React.FC = () => {
  const { courseId } = useParams();
  const location = useLocation();
  const dispatch = useDispatch();
  const studentId = useSelector(selectStudentId);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const [expandedIndex, setExpandedIndex] = useState<number | null>(1);
  const [openPaymentConfirmation, setOpenPaymentConfirmation] = useState(false);
  const [loginConfirmation, setLoginConfirmation] = useState(false);
  const [successToastShown, setSuccessToastShown] = useState(false);

  const fetchCourse = async (id: string): Promise<CourseInterface> => {
    try {
      const response = await getIndividualCourse(id);
      return response?.data?.data as CourseInterface;
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to load course", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
      throw error;
    }
  };

  const fetchLessons = async (id: string) => {
    try {
      const response = await getLessonsByCourse(id);
      return response?.data || [];
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to load lessons", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
      throw error;
    }
  };

  const { data, isLoading, refreshData } = useApiData(fetchCourse, courseId);
  const { data: lessons, isLoading: isLessonsLoading } = useApiData(
    fetchLessons,
    courseId
  );

  const course: CourseInterface | null = data;

  useEffect(() => {
    if (course) {
      dispatch(setCourse({ course }));
    }
  }, [course, dispatch]);

  useEffect(() => {
    if (location.hash === "#success" && !successToastShown) {
      toast.success("Successfully enrolled into the course", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
      setSuccessToastShown(true);
    }
  }, [location.hash, successToastShown]);

  if (isLoading || isLessonsLoading) {
    return <ViewCourseShimmer />;
  }

  const enrolled = Boolean(
    studentId && course?.coursesEnrolled?.includes(studentId)
  );
  const lessonList = Array.isArray(lessons) ? lessons : [];
  const firstLessonId = lessonList[0]?._id;

  const handleEnroll = () => {
    if (!isLoggedIn) {
      setLoginConfirmation(true);
    } else {
      setOpenPaymentConfirmation(true);
    }
  };

  return (
    <div className='bg-[#F5F5F7] min-h-screen pb-20'>
      <LoginConfirmation
        confirm={loginConfirmation}
        setConfirm={setLoginConfirmation}
      />
      <PaymentConfirmationModal
        open={openPaymentConfirmation}
        setUpdated={refreshData}
        courseDetails={{
          price: course?.price ?? 0,
          overview: course?.description ?? "",
          isPaid: course?.isPaid ?? false,
        }}
        setOpen={setOpenPaymentConfirmation}
      />

      {/* Editorial Hero Banner */}
      <section className='bg-white border-b border-black/[0.06]'>
        <div className='mx-auto max-w-6xl px-6 py-10'>
          <Link
            to='/courses'
            className='text-[13px] font-medium text-[#0071E3] hover:underline'
          >
            &lsaquo; All Courses
          </Link>

          <div className='mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start'>
            <div className='lg:col-span-7'>
              <div className='flex flex-wrap items-center gap-2 text-[13px] text-[#6E6E73] mb-3'>
                {course?.category && (
                  <span className='font-medium text-[#1D1D1F]'>
                    {course.category}
                  </span>
                )}
                {course?.category && course?.level && <span>&middot;</span>}
                {course?.level && <span>{course.level}</span>}
                {course?.duration ? (
                  <>
                    <span>&middot;</span>
                    <span>{course.duration} hours</span>
                  </>
                ) : null}
              </div>

              <h1 className='text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-[38px] leading-[1.12]'>
                {course?.title}
              </h1>

              <p className='mt-4 text-[16px] leading-relaxed text-[#6E6E73]'>
                {course?.description}
              </p>

              <div className='mt-8 flex flex-wrap items-center gap-3'>
                {enrolled && firstLessonId ? (
                  <Link
                    to={`watch-lessons/${firstLessonId}`}
                    className='apple-btn-primary px-7'
                  >
                    Continue Learning
                  </Link>
                ) : (
                  <button
                    type='button'
                    disabled={enrolled}
                    onClick={handleEnroll}
                    className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium transition-all ${
                      enrolled
                        ? "bg-[#E8F5E9] text-[#1B5E20] cursor-default"
                        : "apple-btn-primary"
                    }`}
                  >
                    {enrolled ? (
                      <>
                        <span>Enrolled</span>
                        <MdDone className='text-lg' />
                      </>
                    ) : (
                      <span>
                        {course?.isPaid
                          ? `Enroll · ${formatToINR(course?.price ?? 0)}`
                          : "Enroll for Free"}
                      </span>
                    )}
                  </button>
                )}

                {firstLessonId && !enrolled && (
                  <Link
                    to={`watch-lessons/${firstLessonId}`}
                    className='apple-btn-secondary px-6'
                  >
                    Preview Lessons
                  </Link>
                )}
              </div>
            </div>

            {/* Cover Card */}
            <div className='lg:col-span-5'>
              <div className='overflow-hidden rounded-2xl bg-white border border-black/[0.06] shadow-appleSm'>
                <div className='aspect-[16/10] w-full overflow-hidden bg-[#E8E8ED]'>
                  <img
                    className='h-full w-full object-cover'
                    src={course?.thumbnailUrl}
                    alt={course?.title || "Course cover"}
                  />
                </div>
                <div className='px-5 py-4 flex items-center justify-between'>
                  <div>
                    <p className='text-[12px] text-[#6E6E73]'>Access</p>
                    <p className='text-xl font-semibold tracking-tight text-[#1D1D1F] tabular-nums'>
                      {course?.isPaid
                        ? formatToINR(course?.price ?? 0)
                        : "Free"}
                    </p>
                  </div>
                  <div className='text-right'>
                    <p className='text-[12px] text-[#6E6E73]'>Curriculum</p>
                    <p className='text-[15px] font-semibold text-[#1D1D1F] tabular-nums'>
                      {lessonList.length} lessons
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className='mx-auto max-w-6xl px-6 pt-10'>
        <div className='grid grid-cols-1 gap-8 lg:grid-cols-12'>
          <div className='lg:col-span-8 space-y-8'>
            {/* Curriculum */}
            <div className='rounded-3xl bg-white border border-black/[0.05] shadow-appleSm overflow-hidden'>
              <div className='border-b border-black/[0.06] px-6 py-5'>
                <h2 className='text-xl font-semibold text-[#1D1D1F]'>
                  Curriculum &amp; Lessons
                </h2>
              </div>

              <div className='divide-y divide-black/[0.06]'>
                {/* Module 1: Guidelines */}
                <div>
                  <button
                    type='button'
                    onClick={() =>
                      setExpandedIndex(expandedIndex === 0 ? null : 0)
                    }
                    className='w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F5F5F7]/70 transition-colors'
                  >
                    <span className='text-[15px] font-semibold text-[#1D1D1F]'>
                      Getting Started &amp; Course Guidelines
                    </span>
                    {expandedIndex === 0 ? (
                      <FaAngleUp className='text-[#6E6E73]' />
                    ) : (
                      <FaAngleDown className='text-[#6E6E73]' />
                    )}
                  </button>
                  {expandedIndex === 0 && course?.guidelinesUrl && (
                    <div className='border-t border-black/[0.05] bg-[#F5F5F7]/40'>
                      <a
                        href={course.guidelinesUrl}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='px-6 py-4 flex items-center gap-3 hover:bg-black/[0.03] transition-colors'
                      >
                        <IoBookSharp className='text-[#0071E3] text-lg shrink-0' />
                        <span className='text-[14px] font-medium text-[#1D1D1F]'>
                          Download Course Guidelines (PDF)
                        </span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Module 2: Video Lessons */}
                <div>
                  <button
                    type='button'
                    onClick={() =>
                      setExpandedIndex(expandedIndex === 1 ? null : 1)
                    }
                    className='w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F5F5F7]/70 transition-colors'
                  >
                    <span className='text-[15px] font-semibold text-[#1D1D1F]'>
                      Video Lessons ({lessonList.length})
                    </span>
                    {expandedIndex === 1 ? (
                      <FaAngleUp className='text-[#6E6E73]' />
                    ) : (
                      <FaAngleDown className='text-[#6E6E73]' />
                    )}
                  </button>
                  {expandedIndex === 1 && (
                    <ul className='divide-y divide-black/[0.05] border-t border-black/[0.05]'>
                      {lessonList.map((lesson: any, idx: number) => (
                        <li key={lesson._id}>
                          <Link
                            to={`watch-lessons/${lesson._id}`}
                            className='px-6 py-4 flex items-center justify-between gap-4 hover:bg-[#0071E3]/[0.05] transition-colors'
                          >
                            <div className='flex items-center gap-3 min-w-0'>
                              <span className='flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0071E3]/10 text-[12px] font-semibold text-[#0071E3]'>
                                {idx + 1}
                              </span>
                              <span className='truncate text-[14px] font-medium text-[#1D1D1F]'>
                                {String(lesson.title || "").replace(/^\d+\.\s*/, "")}
                              </span>
                            </div>
                            <span className='inline-flex items-center gap-1.5 text-[12px] text-[#6E6E73] shrink-0'>
                              <BiVideo className='text-[#0071E3]' />
                              {lesson.duration} min
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* About */}
            {course?.about && (
              <div className='rounded-3xl bg-white border border-black/[0.05] p-6 shadow-appleSm'>
                <h2 className='text-xl font-semibold text-[#1D1D1F] mb-3'>
                  About this course
                </h2>
                <p className='text-[15px] leading-relaxed text-[#6E6E73] whitespace-pre-line'>
                  {course.about}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Syllabus & Requirements */}
          <div className='lg:col-span-4 space-y-6'>
            {course?.syllabus && course.syllabus.length > 0 && (
              <div className='rounded-3xl bg-white border border-black/[0.05] p-6 shadow-appleSm'>
                <h3 className='text-[16px] font-semibold text-[#1D1D1F] mb-4'>
                  What you&apos;ll learn
                </h3>
                <ul className='space-y-3'>
                  {course.syllabus.map((item, idx) => (
                    <li
                      key={idx}
                      className='flex items-start gap-2.5 text-[14px] text-[#6E6E73]'
                    >
                      <MdDone className='mt-0.5 shrink-0 text-[#0071E3] text-base' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {course?.requirements && course.requirements.length > 0 && (
              <div className='rounded-3xl bg-white border border-black/[0.05] p-6 shadow-appleSm'>
                <h3 className='text-[16px] font-semibold text-[#1D1D1F] mb-4'>
                  Prerequisites
                </h3>
                <ul className='space-y-2.5'>
                  {course.requirements.map((item, idx) => (
                    <li
                      key={idx}
                      className='flex items-start gap-2.5 text-[14px] text-[#6E6E73]'
                    >
                      <span className='mt-2 h-1.5 w-1.5 rounded-full bg-[#6E6E73] shrink-0' />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ViewCourseStudent;
