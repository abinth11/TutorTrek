import React, { useState, useEffect } from "react";
import MyCourseCard from "./my-course-card";
import { getCourseByStudent } from "../../../api/endpoints/course/course";
import { toast } from "react-toastify";
import { CourseInterface } from "../../../types/course";
import { Link } from "react-router-dom";
import ProfileCardShimmer from "../../shimmer/profile-card-shimmer";

const MyCourses: React.FC = () => {
  const [courses, setCourse] = useState<CourseInterface[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getCourseByStudent();
        setCourse(Array.isArray(response?.data) ? response.data : []);
      } catch (error: any) {
        toast.error(error?.data?.message || "Failed to load courses", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className='space-y-6'>
      <div className='flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
        <div>
          <h1 className='text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F]'>
            My Courses
          </h1>
          <p className='mt-1 text-[15px] text-[#6E6E73]'>
            {courses.length} enrolled{" "}
            {courses.length === 1 ? "course" : "courses"} ready to watch.
          </p>
        </div>
        <Link to='/courses' className='apple-btn-secondary self-start sm:self-auto'>
          Explore More
        </Link>
      </div>

      {loading ? (
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {Array.from({ length: 3 }).map((_, index) => (
            <ProfileCardShimmer key={index} />
          ))}
        </div>
      ) : courses.length > 0 ? (
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {courses.map((course) => (
            <Link
              to={`/courses/${course._id}`}
              key={course._id}
              className='block h-full'
            >
              <MyCourseCard {...course} />
            </Link>
          ))}
        </div>
      ) : (
        <div className='rounded-2xl bg-white border border-black/[0.06] py-16 px-6 text-center'>
          <h2 className='text-[17px] font-semibold text-[#1D1D1F]'>
            You haven&apos;t enrolled in any courses yet
          </h2>
          <p className='mt-1 text-[14px] text-[#6E6E73]'>
            Browse the catalog to start learning today.
          </p>
          <Link to='/courses' className='apple-btn-primary mt-5'>
            Browse Courses
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyCourses;
