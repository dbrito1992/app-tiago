export function setDeep(obj: any, path: string, value: any): any {
  const keys = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  const lastKey = keys.pop()!;
  
  // recursiva interna
  function update(current: any, i: number): any {
    const key = keys[i];
    if (i === keys.length) {
      if (Array.isArray(current)) {
        const copy = [...current];
        copy[Number(lastKey)] = value;
        return copy;
      }
      return { ...current, [lastKey]: value };
    }

    const next = current?.[key];
    const newChild = update(
      next ?? (isNaN(Number(keys[i + 1])) ? {} : []),
      i + 1
    );

    if (Array.isArray(current)) {
      const copy = [...current];
      copy[Number(key)] = newChild;
      return copy;
    }

    return { ...current, [key]: newChild };
  }

  return update(obj, 0);
}
