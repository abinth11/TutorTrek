import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectStudent } from "../../../redux/reducers/studentSlice";
import { getCourseByStudent } from "../../../api/endpoints/course/course";
import { CourseInterface } from "../../../types/course";

const DashHome: React.FC = () => {
  const student = useSelector(selectStudent);
  const [enrolledCourses, setEnrolledCourses] = useState<CourseInterface[]>([]);
  const [loading, setLoading] = useState(true);
  const [weeklyGoalDays, setWeeklyGoalDays] = useState<number>(() => {
    const saved = localStorage.getItem("tutortrek_weekly_goal");
    return saved ? Number(saved) || 4 : 4;
  });

  useEffect(() => {
    const loadEnrolled = async () => {
      try {
        const res = await getCourseByStudent();
        setEnrolledCourses(Array.isArray(res?.data) ? res.data : []);
      } catch {
        setEnrolledCourses([]);
      } finally {
        setLoading(false);
      }
    };
    loadEnrolled();
  }, []);

  const handleGoalSelect = (days: number) => {
    setWeeklyGoalDays(days);
    localStorage.setItem("tutortrek_weekly_goal", String(days));
  };

  const firstName = student.studentDetails?.firstName || "there";
  const totalHours = enrolledCourses.reduce(
    (sum, c) => sum + (Number(c.duration) || 0),
    0
  );
  const interestsCount = student.studentDetails?.interests?.length ?? 0;

  return (
    <div className='space-y-8'>
      {/* Header */}
      <div className='flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <h1 className='text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F]'>
            Welcome back, {firstName}
          </h1>
          <p className='mt-1 text-[15px] text-[#6E6E73]'>
            Pick up where you left off or explore something new.
          </p>
        </div>
        <Link to='/courses' className='apple-btn-primary self-start sm:self-auto'>
          Browse Courses
        </Link>
      </div>

      {/* Metrics Row */}
      <div className='grid grid-cols-1 gap-4 sm:grid-cols-3'>
        <div className='rounded-2xl bg-white border border-black/[0.06] p-5'>
          <p className='text-[12px] font-medium text-[#6E6E73]'>
            Enrolled Courses
          </p>
          <p className='mt-2 text-3xl font-semibold tracking-tight text-[#1D1D1F] tabular-nums'>
            {enrolledCourses.length}
          </p>
        </div>
        <div className='rounded-2xl bg-white border border-black/[0.06] p-5'>
          <p className='text-[12px] font-medium text-[#6E6E73]'>
            Course Content
          </p>
          <p className='mt-2 text-3xl font-semibold tracking-tight text-[#1D1D1F] tabular-nums'>
            {totalHours} hrs
          </p>
        </div>
        <div className='rounded-2xl bg-white border border-black/[0.06] p-5'>
          <p className='text-[12px] font-medium text-[#6E6E73]'>
            Focus Areas
          </p>
          <p className='mt-2 text-3xl font-semibold tracking-tight text-[#1D1D1F] tabular-nums'>
            {interestsCount}
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className='grid grid-cols-1 gap-6 lg:grid-cols-12'>
        {/* Continue Learning */}
        <div className='lg:col-span-8 rounded-2xl bg-white border border-black/[0.06] p-6'>
          <div className='flex items-baseline justify-between mb-5'>
            <h2 className='text-[18px] font-semibold text-[#1D1D1F]'>
              Continue Learning
            </h2>
            <Link
              to='/dashboard/my-courses'
              className='text-[13px] font-medium text-[#0071E3] hover:underline'
            >
              View all &rsaquo;
            </Link>
          </div>

          {loading ? (
            <div className='space-y-4 animate-pulse'>
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className='flex items-center gap-4 rounded-xl border border-black/[0.05] p-3'
                >
                  <div className='h-16 w-28 rounded-lg bg-black/[0.06] shrink-0' />
                  <div className='flex-1 space-y-2'>
                    <div className='h-4 w-3/4 rounded bg-black/[0.07]' />
                    <div className='h-3 w-1/3 rounded bg-black/[0.05]' />
                  </div>
                </div>
              ))}
            </div>
          ) : enrolledCourses.length > 0 ? (
            <div className='divide-y divide-black/[0.05]'>
              {enrolledCourses.slice(0, 4).map((course) => (
                <Link
                  key={course._id}
                  to={`/courses/${course._id}`}
                  className='group flex flex-col sm:flex-row sm:items-center gap-4 py-4 first:pt-0 last:pb-0'
                >
                  <div className='h-20 w-full sm:w-32 shrink-0 overflow-hidden rounded-xl bg-[#E8E8ED]'>
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-105'
                    />
                  </div>
                  <div className='min-w-0 flex-1'>
                    <p className='text-[12px] font-medium text-[#6E6E73]'>
                      {course.category} &middot; {course.level}
                    </p>
                    <h3 className='mt-0.5 text-[15px] font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors line-clamp-1'>
                      {course.title}
                    </h3>
                    <p className='mt-1 text-[13px] text-[#6E6E73]'>
                      {course.duration} hours of content
                    </p>
                  </div>
                  <span className='text-[13px] font-medium text-[#0071E3] shrink-0'>
                    Resume &rsaquo;
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className='py-12 text-center'>
              <p className='text-[15px] font-medium text-[#1D1D1F]'>
                No enrolled courses yet
              </p>
              <p className='mt-1 text-[13px] text-[#6E6E73]'>
                Explore the catalog to start your first course.
              </p>
              <Link to='/courses' className='apple-btn-secondary mt-5'>
                Explore Catalog
              </Link>
            </div>
          )}
        </div>

        {/* Weekly Learning Rhythm */}
        <div className='lg:col-span-4 rounded-2xl bg-white border border-black/[0.06] p-6 flex flex-col justify-between'>
          <div>
            <h2 className='text-[18px] font-semibold text-[#1D1D1F]'>
              Weekly Study Goal
            </h2>
            <p className='mt-1.5 text-[13px] leading-relaxed text-[#6E6E73]'>
              Choose how many days per week you want to complete a lesson or
              quiz.
            </p>

            <div className='mt-5 grid grid-cols-3 gap-2'>
              {[3, 4, 5].map((days) => {
                const active = weeklyGoalDays === days;
                return (
                  <button
                    key={days}
                    type='button'
                    onClick={() => handleGoalSelect(days)}
                    className={`rounded-xl py-3 text-center border transition-all ${
                      active
                        ? "border-[#0071E3] bg-[#0071E3]/[0.08] text-[#0071E3] font-semibold"
                        : "border-black/[0.08] bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/[0.05]"
                    }`}
                  >
                    <div className='text-[18px] tabular-nums'>{days}</div>
                    <div className='text-[11px] opacity-75'>days/wk</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className='mt-6 rounded-xl bg-[#F5F5F7] p-4'>
            <p className='text-[12px] font-medium text-[#1D1D1F]'>
              Current target: {weeklyGoalDays} days per week
            </p>
            <p className='mt-1 text-[12px] leading-relaxed text-[#6E6E73]'>
              Consistent 20-minute sessions build lasting mastery faster than
              occasional marathons.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashHome;
