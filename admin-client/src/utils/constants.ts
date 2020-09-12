import {
  Dashboard,
  Feedback,
  Group,
  Notifications,
  Person,
  ReportProblem
} from "@material-ui/icons";
import { AppRoute } from "./globalTypes";
import ManageRecruiters from "../pages/ManageRecruiters";

export const APPLICANT_ROLE = "applicant";

export const RECRUITER_ROLE = "recruiter";

export const ADMIN_ROLE = "admin";

export const ROUTES: AppRoute[] = [
  {
    path: "/dashboard",
    name: "Dashboard",
    icon: Dashboard,
    component: null as any
  },
  {
    path: "/user",
    name: "Profile",
    icon: Person,
    component: null as any
  },
  {
    path: "/manage-recruiters",
    name: "Manage Recruiters",
    icon: Group,
    component: ManageRecruiters
  },
  {
    path: "/issues-report",
    name: "Issues Report",
    icon: ReportProblem,
    component: null as any
  },
  {
    path: "/feedback",
    name: "User Feedback",
    icon: Feedback,
    component: null as any
  },
  {
    path: "/notifications",
    name: "Notifications",
    icon: Notifications,
    component: null as any
  }
];
