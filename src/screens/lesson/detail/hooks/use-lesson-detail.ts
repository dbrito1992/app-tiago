import { useEffect } from "react";
import { client } from "../../../../../src/client";
import { useAuthQuery } from "../../../../../src/lib";

export function useLessonDetail({guid, id}: {guid?:string, id?: number | string}) {

  const {
    data: lessonData,
    isFetching: isLoadingLesson,
    error: lessonError,
    refetch: refetchLesson,
  } = useAuthQuery({
    queryKey: ["lesson-detail", (id || guid)],
    queryFn: async () => {

      if(guid) {
        return client({
          url: "/education/lesson/{guid}",
          method: "get",
          body: { params: { guid, } },
        });
      }
      
      if(id) {
        return client({
          url: "/education/lesson/id/{id}",
          method: "get",
          body: { params: { id: Number(id) } },
        });
      }
      

      return null
    },
    enabled: Boolean(guid || id),
  });

  const lesson = lessonData?.item;
  const isAccessGranted = lesson?.isAccessGranted ?? false;

  useEffect(() => {
    if(guid) {
      refetchLesson()
    }
  }, [guid])

  return {
    lesson,
    isAccessGranted,
    isLoadingLesson,
    lessonError,
    refetchLesson,
  };
}
