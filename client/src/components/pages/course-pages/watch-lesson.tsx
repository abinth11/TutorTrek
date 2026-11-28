import React, { useState, useEffect } from "react";
import VideoPlayer from "./video-player";
import AboutLesson from "./about-lesson";
import Quizzes from "./quizzes-page";
import Discussion from "./discussion-page";
import { useParams, Link } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getLessonById,
  getLessonsByCourse,
} from "../../../api/endpoints/course/lesson";
import {
  ApiResponseLesson,
  Media,
} from "../../../api/types/apiResponses/ap-response-lesson";
import { BiVideo } from "react-icons/bi";
import { useSelector, useDispatch } from "react-redux";
import { selectStudentId } from "../../../redux/reducers/studentSlice";
import { selectCourse, setCourse } from "redux/reducers/courseSlice";
import { getIndividualCourse } from "../../../api/endpoints/course/course";
import ShimmerEffectWatchLessons from "../../shimmer/watch-lessons-shimmer";
import ShimmerVideoPlayer from "../../shimmer/shimmer-video-player";

const WatchLessons: React.FC = () => {
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const [isLoadingAllLessons, setIsLoadingAllLessons] = useState(false);
  const [isLoadingLesson, setIsLoadingLesson] = useState(false);
  const [lesson, setLesson] = useState<ApiResponseLesson | null>(null);
  const [allLessons, setAllLessons] = useState<Array<ApiResponseLesson>>([]);
  const [videoKey, setVideoKey] = useState<string | null>(null);
  const { lessonId, courseId } = useParams();
  const [currentLessonId, setCurrentLessonId] = useState<string | undefined>(
    lessonId
  );
  const dispatch = useDispatch();
  const studentId = useSelector(selectStudentId);
  const currentCourse = useSelector(selectCourse);

  let isCoursePurchased = false;
  if (currentCourse) {
    isCoursePurchased = !currentCourse.isPaid
      ? true
      : Boolean(studentId && currentCourse.coursesEnrolled?.includes(studentId));
  }

  const fetchLessonsByCourse = async (cId: string) => {
    try {
      setIsLoadingAllLessons(true);
      const response = await getLessonsByCourse(cId);
      setAllLessons(response?.data || []);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to load lessons", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    } finally {
      setIsLoadingAllLessons(false);
    }
  };

  const fetchLesson = async (lId: string) => {
    try {
      setIsLoadingLesson(true);
      const response = await getLessonById(lId);
      setLesson(response?.data);
      const key =
        response?.data?.media?.find(
          (media: Media) => media.name === "lessonVideo"
        )?.key ?? null;
      setVideoKey(key);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to load lesson", {
        position: toast.POSITION.BOTTOM_RIGHT,
      });
    } finally {
      setIsLoadingLesson(false);
    }
  };

  useEffect(() => {
    if (currentLessonId) {
      fetchLesson(currentLessonId);
    }
  }, [currentLessonId]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (courseId) {
      fetchLessonsByCourse(courseId);
      if (!currentCourse || currentCourse._id !== courseId) {
        getIndividualCourse(courseId)
          .then((res) => {
            if (res?.data?.data) {
              dispatch(setCourse({ course: res.data.data }));
            }
          })
          .catch(() => {});
      }
    }
  }, [courseId]);

  if (isLoadingAllLessons && isLoadingLesson) {
    return <ShimmerEffectWatchLessons />;
  }

  const tabs = [
    { label: "About", index: 0 },
    { label: "Discussion", index: 1 },
    { label: "Quizzes", index: 2 },
  ];

  return (
    <div className='bg-[#F5F5F7] min-h-screen'>
      <div className='mx-auto max-w-6xl px-6 py-6'>
        <div className='mb-4 flex items-center justify-between'>
          <Link
            to={`/courses/${courseId}`}
            className='text-[13px] font-medium text-[#0071E3] hover:underline'
          >
            &lsaquo; Back to Course
          </Link>
          {currentCourse?.title && (
            <span className='hidden sm:inline truncate max-w-md text-[13px] font-medium text-[#6E6E73]'>
              {currentCourse.title}
            </span>
          )}
        </div>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-12'>
          {/* Main Theater + Tabs */}
          <div className='lg:col-span-8 space-y-6'>
            <div className='overflow-hidden rounded-2xl bg-black shadow-appleMd aspect-video'>
              {isLoadingLesson ? (
                <ShimmerVideoPlayer />
              ) : (
                <VideoPlayer
                  videoKey={videoKey}
                  isCoursePurchased={isCoursePurchased}
                />
              )}
            </div>

            <div className='rounded-2xl bg-white border border-black/[0.06] p-6'>
              {lesson?.title && (
                <h1 className='text-xl font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-4'>
                  {String(lesson.title).replace(/^\d+\.\s*/, "")}
                </h1>
              )}

              {/* Apple Segmented Control */}
              <div className='inline-flex rounded-full bg-[#F5F5F7] p-1 border border-black/[0.05]'>
                {tabs.map((tab) => (
                  <button
                    key={tab.label}
                    type='button'
                    onClick={() => setSelectedItemIndex(tab.index)}
                    className={`rounded-full px-5 py-2 text-[14px] font-medium transition-all duration-200 ${
                      selectedItemIndex === tab.index
                        ? "bg-white text-[#1D1D1F] shadow-appleSm"
                        : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className='mt-6'>
                {selectedItemIndex === 0 && (
                  <AboutLesson
                    about={lesson?.description ?? ""}
                    contents={lesson?.contents}
                  />
                )}
                {selectedItemIndex === 1 && (
                  <Discussion lessonId={currentLessonId ?? ""} />
                )}
                {selectedItemIndex === 2 && (
                  <Quizzes lessonId={currentLessonId} />
                )}
              </div>
            </div>
          </div>

          {/* Lessons Sidebar (visible on both mobile & desktop) */}
          <aside className='lg:col-span-4'>
            <div className='rounded-3xl bg-white border border-black/[0.05] shadow-appleSm overflow-hidden lg:sticky lg:top-24'>
              <div className='border-b border-black/[0.06] px-6 py-4 flex items-center justify-between'>
                <h2 className='text-[16px] font-semibold text-[#1D1D1F]'>
                  Course Lessons
                </h2>
                <span className='rounded-full bg-[#F5F5F7] px-2.5 py-0.5 text-[12px] font-medium text-[#6E6E73] tabular-nums'>
                  {allLessons.length}
                </span>
              </div>
              <ul className='divide-y divide-black/[0.05] max-h-[32rem] overflow-y-auto scrollbar-thin'>
                {allLessons.map((item, index) => {
                  const isCurrent = item._id === currentLessonId;
                  return (
                    <li
                      key={item._id}
                      onClick={() => setCurrentLessonId(item._id)}
                      className={`px-5 py-4 flex items-start gap-3 cursor-pointer transition-colors ${
                        isCurrent
                          ? "bg-[#0071E3]/[0.08]"
                          : "hover:bg-[#F5F5F7]"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${
                          isCurrent
                            ? "bg-[#0071E3] text-white"
                            : "bg-black/[0.06] text-[#6E6E73]"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div className='min-w-0 flex-1'>
                        <p
                          className={`text-[14px] font-medium leading-snug ${
                            isCurrent ? "text-[#0071E3]" : "text-[#1D1D1F]"
                          }`}
                        >
                          {String(item.title || "").replace(/^\d+\.\s*/, "")}
                        </p>
                        <div className='mt-1 flex items-center gap-1.5 text-[12px] text-[#6E6E73]'>
                          <BiVideo className='shrink-0' />
                          <span>{item.duration} min</span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default WatchLessons;
