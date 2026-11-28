import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import ErrorElement from "./components/common/error-element";
import SplashScreen from "./components/common/splash-screen";
import { Student, Admin } from "./App";
import { Instructor } from "./App";
import InstructorDashboard from "./components/pages/instructors/instructor-dash-board";
import StripeContainer from "./components/pages/payment-stripe/stripe-container";
import AddCategory from "./components/pages/categories/add-category";
import EditCategory from "./components/pages/categories/edit-category";
import ListCategories from "./components/pages/categories/list-category";
import DashHome from "./components/pages/student-dash/dash-home";
import InstructorChannels from "./components/pages/channel/instructor-channels";

const LazyListCourse = lazy(
  () => import("./components/pages/course-pages/list-course")
);

const LazyInstructorsListing = lazy(
  () => import("./components/pages/instructors/list-all-instructors")
);

const LazyStudentDash = lazy(
  () => import("./components/pages/student-dash/user-dashboard")
);

const LazyInstructorIndex = lazy(
  () =>
    import("./components/pages/instructor-management/view-instructors-index")
);

const LazyStudents = lazy(
  () => import("./components/pages/student-management/students-tab")
);

const LazyCategories = lazy(
  () => import("./components/pages/categories/category-page")
);

const LazyViewCourse = lazy(
  () => import("./components/pages/course-pages/view-course")
);

const LazyWatchLesson = lazy(
  () => import("./components/pages/course-pages/watch-lesson")
);

const LazyAddCourse = lazy(
  () => import("./components/pages/add-course/add-course-form")
);

const LazyViewLesson = lazy(
  () => import("./components/pages/add-lesson/view-lessons")
);

const LazyListCourseInstructors = lazy(
  () => import("./components/pages/add-lesson/list-course-for-instructors")
);

const LazyEditLesson = lazy(
  () => import("./components/pages/add-lesson/edit-lesson")
);

const LazyEditCourse = lazy(
  () => import("./components/pages/add-course/edit-course")
);

const LazyMyStudents = lazy(
  () => import("./components/pages/instructors/my-students")
);

const LazyInstructorProfile = lazy(
  () => import("./components/pages/instructors/insructor-profile")
);

const LazyViewInstructor = lazy(
  () => import("./components/pages/instructors/view-instructor")
);

const LazyStudentProfile = lazy(
  () => import("./components/pages/student-dash/my-profile")
);

const LazyStudentCourses = lazy(
  () => import("./components/pages/student-dash/my-courses")
);

const LazyStudentHomePage = lazy(
  () => import("./components/pages/students/student-home-page")
);

const LazyStudentLogin = lazy(
  () => import("./components/pages/students/student-login-page")
);
const LazyStudentRegister = lazy(
  () => import("./components/pages/students/student-registration-page")
);
const LazyInstructorLogin = lazy(
  () => import("./components/pages/instructors/instructor-login-page")
);
const LazyInstructorRegister = lazy(
  () => import("./components/pages/instructors/instructor-register-page")
);
const LazyAdminHome = lazy(
  () => import("./components/pages/admin/admin-home-page")
);
const LazyInstructorRequests = lazy(
  () =>
    import("./components/pages/instructor-management/viewInstructor-requests")
);
const LazyViewMoreInstructorRequest = lazy(
  () =>
    import(
      "./components/pages/instructor-management/view-more-instructor-request"
    )
);
const LazyViewBlockedInstructors = lazy(
  () =>
    import("./components/pages/instructor-management/view-blocked-instructors")
);

const LazyCommunity = lazy(
  () => import("./components/pages/community/community-home")
);

const LazyAboutUs = lazy(() => import("./components/pages/about/about-us"));

const LazyContactPage = lazy(
  () => import("./components/pages/contact/contact-us")
);

const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <Student />,
    errorElement: <ErrorElement />,
    children: [
      {
        path: "/",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyStudentHomePage />
          </Suspense>  
        ),
      },
      {
        path: "/courses",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyListCourse />
          </Suspense>
        ),
      },
      {
        path: "/courses/:courseId",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyViewCourse />
          </Suspense> 
        ),
      },
      {
        path: "/courses/:courseId/watch-lessons/:lessonId",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyWatchLesson />
          </Suspense>
        ),
      },
      {
        path: "/tutors", 
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyInstructorsListing />
          </Suspense>
        ),
      },
      {
        path: "/tutors/:tutorId",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyViewInstructor />
          </Suspense>
        ),
      },
      {
        path: "/community",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyCommunity />
          </Suspense>
        ),
      },
      {
        path: "/about",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyAboutUs />
          </Suspense>
        ),
      },
      {
        path: "/contact",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyContactPage />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <Suspense fallback={<SplashScreen fullScreen={false} />}>
        <LazyStudentDash />
      </Suspense>
    ),
    children: [
      {
        path: "",
        element: <DashHome />,
      },
      {
        path: "my-courses",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyStudentCourses />
          </Suspense>
        ),
      },
      {
        path: "my-profile",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyStudentProfile />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "courses/:courseId/payment",
    element: <StripeContainer />,
  },
  {
    path: "/login",
    element: (
      <Suspense fallback={<SplashScreen fullScreen={false} />}>
        <LazyStudentLogin />
      </Suspense>
    ),
  },
  {
    path: "/register",
    element: (
      <Suspense fallback={<SplashScreen fullScreen={false} />}>
        <LazyStudentRegister />
      </Suspense>
    ),
  },
  {
    path: "/instructors/login",
    element: (
      <Suspense fallback={<SplashScreen fullScreen={false} />}>
        <LazyInstructorLogin />
      </Suspense>
    ),
  },
  {
    path: "/instructors/register",
    element: (
      <Suspense fallback={<SplashScreen fullScreen={false} />}>
        <LazyInstructorRegister />
      </Suspense>
    ),
  },
  {
    path: "admin",
    element: <Admin />,
    errorElement: <ErrorElement />,
    children: [
      {
        path: "",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyAdminHome />
          </Suspense>
        ),
      },
      {
        path: "instructors",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyInstructorIndex />
          </Suspense>
        ),
        children: [
          {
            path: "requests",
            element: (
              <Suspense fallback={<SplashScreen fullScreen={false} />}>
                <LazyInstructorRequests />
              </Suspense>
            ),
          },
          {
            path: "requests/:id",
            element: (
              <Suspense fallback={<SplashScreen fullScreen={false} />}>
                <LazyViewMoreInstructorRequest />
              </Suspense>
            ),
          },
          {
            path: "blocked",
            element: (
              <Suspense fallback={<SplashScreen fullScreen={false} />}>
                <LazyViewBlockedInstructors />
              </Suspense>
            ),
          },
        ],
      },
      {
        path: "students",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyStudents />
          </Suspense>
        ),
      },
      {
        path: "categories",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyCategories />
          </Suspense>
        ),
        children: [
          {
            path: "",
            element: <ListCategories />,
          },
          {
            path: "add-category",
            element: <AddCategory />,
          },
          {
            path: "edit-category/:categoryId",
            element: <EditCategory />,
          },
        ],
      },
    ],
  },
  {
    path: "instructors",
    element: <Instructor />,
    errorElement: <ErrorElement />,
    children: [
      {
        path: "/instructors",
        element: <InstructorDashboard />,
      },
      {
        path: "add-course",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyAddCourse />
          </Suspense>
        ),
      },
      {
        path: "view-course",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyListCourseInstructors />
          </Suspense>
        ),
      },
      {
        path: "edit-course/:courseId",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyEditCourse />
          </Suspense>
        ),
      },
      {
        path: "view-lessons/:courseId",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyViewLesson />
          </Suspense>
        ),
      },
      {
        path: "view-lessons/:courseId/edit-lesson/:lessonId",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyEditLesson />
          </Suspense>
        ),
      },
      {
        path: "view-students",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyMyStudents />
          </Suspense>
        ),
      },
      {
        path: "view-profile",
        element: (
          <Suspense fallback={<SplashScreen fullScreen={false} />}>
            <LazyInstructorProfile />
          </Suspense>
        ),
      },
      {
        path: "view-channels",
        element: <InstructorChannels />,
      },
    ],
  },
]);
export default AppRouter;
