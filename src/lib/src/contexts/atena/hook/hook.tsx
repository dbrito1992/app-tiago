import { parseJSON } from "../../../utils";
import { useAtenaContext } from "../context";
import { DynamicSectionResult } from "./type";

export const atenaKEY = ({ ref }: { ref: string }) => "Atena_" + ref;

export function useAtena<JsonContent>({ ref }: { ref: string }) {
  const { sections } = useAtenaContext();

  const sectionReference = sections?.find((section) => section.ref === ref) || {
    jsonContent: "",
  };

  const jsonContent = parseJSON(sectionReference?.jsonContent);
  return {
    ...sectionReference,
    jsonContent,
  } as DynamicSectionResult<Partial<JsonContent>>;
}
