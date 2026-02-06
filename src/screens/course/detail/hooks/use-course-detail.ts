import { useEffect, useState } from "react";

import { client } from "../../../../../src/client";
import { useAuthQuery } from "../../../../../src/lib";

export function useCourseDetail(guid?: string) {
  const [selectedModuleId, setSelectedModuleId] = useState<number | undefined>(undefined);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const { data: courseData, isLoading: isLoadingCourse, isFetching: isFetchingCourse } = useAuthQuery({
    queryKey: ["course", guid],
    queryFn: async () => {
      if (!guid) return null;
      return client({
        url: "/education/course/{guid}",
        method: "get",
        body: { params: { guid } },
      });
    },
    enabled: !!guid,
  });

  const course = courseData?.item;

  useEffect(() => {
    if (course?.modules?.[0]?.id) {
      setSelectedModuleId(course.modules[0].id);
    }
  }, [course?.modules]);

  const { data: lessonsData, isLoading: isLoadingLessons, isFetching: isFetchingLessons } = useAuthQuery({
    queryKey: ["lessons", selectedModuleId, guid],
    queryFn: async () => {
      if (!selectedModuleId || !guid) return null;
      return client({
        url: "/education/lesson/getByModuleId/{moduleId}",
        method: "get",
        body: {
          params: {
            moduleId: selectedModuleId,
          },
        },
      });
    },
    enabled: !!selectedModuleId && !!guid,
  });

  const lessons = lessonsData?.item || [];
  const hasLessons = !isLoadingLessons && Array.isArray(lessons) && lessons.length > 0;

  return {
    course,
    lessons,
    hasLessons,
    selectedModuleId,
    isModalVisible,
    isLoadingCourse,
    isLoadingLessons,
    isFetchingCourse,
    isFetchingLessons,
    setSelectedModuleId,
    setIsModalVisible,
  };
}
