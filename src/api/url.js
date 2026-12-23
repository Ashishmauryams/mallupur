const API_URL = {
  AUTH: {
    LOGIN: "/v1/admin/login",
    REGISTER: "/v1/admin/create",
    LOGOUT: "/auth/logout",
    FORGOT_PASSWORD_OTP: "/v1/verification/send-otp",
    FORGOT_PASSWORD_VERIFY: "/v1/verification/forget-pass"
  },
  COMPLAINT: {
    REGISTER: "/v2/problems/create",
    DETAILS: "/v2/problems/my",
    DETAILS_BY_ID: (id) => `/v2/problems/${id}`,
    GET_UPDATE_BY_ID: (id) => `/v2/problems/update/${id}`,
    GET_DELETE_COMPAINT_BY_ID: (id) => `/v2/problems/${id}`,
    GET_ALL_COMPLAINT_BY_ADMIN: "/v2/problems"
  },

  USER: {
    GET_USER: "/v1/users/find",

    GET_ALL_USERS: "/v1/admin/find-all",
    GET_USER_BY_ADMIN: (id) => `/v1/admin/get-id/${id}`,
    GET_DELETEUSER_BY_ADMIN: (id) => `/v1/admin/delete/${id}`,
    GET_FILTER_BY_USERNAME: "/v1/admin/by-username",


    GET_BY_ID: (id) => `/users/${id}`,
    DELETE_ONE: "/v1/users/delete",
    UPDATE_USER: "/v1/users/update"
  },
  PROJECT: {
    CREATE_PROJECT: "/v2/village/create",
    GET_ALL_PROJECT: "/v2/village/find",
    GET_DETAILS_BY_ID: (id) => `/v2/village/byid/${id}`,
    GET_UPDATE_PROJECT: (id) => `/v2/village/update/${id}`,
    GET_DELETE_PROJECT: (id) => `/v2/village/delete/${id}`
  },
  ADMIN_DASHBORAD: {
    GET_TOTAL_NUMBER: "/v1/dashboard/count"
  },
  AICHAT: {
    GET_ASK_AI: "/ai/ask",
    GET_AI_SUMARRY: "/v2/village/ai-usage/summary"
  },
  NOTIFICATION: {
    GET_NOTIFICATION: "/v1/notifications",
    GET_UNREAD_COUNT: "/v1/notifications/unread-count",
    MARK_AS_READ: (id) => `/v1/notifications/${id}/read`,
    MARK_ALL_READ: "/v1/notifications/read-all"
  },
  NEWS: {
    GET_CREATE_NEWS: "/v1/news/admin/news",
    GET_ALL_NEWS: "/v1/news/admin/news",
    GET_NEWS_BY_ID: (id) => `/v1/news/admin/news/${id}`,
    UPDATE_NEWS: (id) => `/v1/news/admin/news/${id}`,
    DELETE_NEWS: (id) => `/v1/news/admin/news/${id}`,
    GET_NEWS_BY_USER: "/v1/news/news"
  }

};

export default API_URL;