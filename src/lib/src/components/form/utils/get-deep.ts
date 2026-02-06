  export function getDeep(obj: any, path: string): any {
    if (!obj || !path) return "";
    
    if (obj[path] !== undefined) return obj[path];
    
    const dotPath = path.replace(/\[(\d+)\]/g, ".$1");
    if (obj[dotPath] !== undefined) return obj[dotPath];
    
    const baseFieldPath = dotPath.split(".").filter(part => isNaN(Number(part))).join(".");
    if (obj[baseFieldPath] !== undefined) return obj[baseFieldPath];
    
    const parts = dotPath.split(".").filter(p => p !== "");
    let result = obj;
    
    for (const part of parts) {
      if (result == null) return "";
      
      if (Array.isArray(result)) {
        const index = parseInt(part);
        if (!isNaN(index) && index >= 0 && index < result.length) {
          result = result[index];
        } else {
          result = result[part as keyof typeof result];
        }
      } else if (typeof result === 'object') {
        result = result[part as keyof typeof result];
      } else {
        return "";
      }
    }
    
    return result || "";
  }