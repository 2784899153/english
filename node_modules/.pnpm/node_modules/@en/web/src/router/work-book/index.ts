import layout from "@/layout/index.vue";

export default [
  {
    path: "/work-book",
    component: layout,
    children: [
      {
        path: "index",
        component: () => import("@/views/WorkBook/index.vue"),
      },
    ],
  },
];
