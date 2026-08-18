/**
 * AUTHOR:AbnerMing
 * INTRODUCE:JSON.stringify helper that serializes BigInt instead of throwing.
 * */
export function bigIntReplacer(_key: string, value: Object): Object {
  if (typeof value === 'bigint') {
    return value.toString();
  }
  return value;
}

export function safeStringify(value: Object): string {
  return JSON.stringify(value, bigIntReplacer);
}

/**
 * Null-guard currentOffset() before scrolling after loadMore finishes.
 * childScroller may exist while currentOffset() is still undefined.
 */
export function scrollAfterLoadMore(scroller: Scroller | undefined, footerHeight: number): boolean {
  const offset = scroller?.currentOffset();
  if (offset === undefined || scroller === undefined) {
    return false;
  }
  scroller.scrollTo({
    xOffset: 0,
    yOffset: offset.yOffset + footerHeight,
  });
  return true;
}
