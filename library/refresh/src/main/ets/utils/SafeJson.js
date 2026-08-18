/**
 * JSON.stringify helper that serializes BigInt instead of throwing.
 */
function bigIntReplacer(_key, value) {
    return typeof value === 'bigint' ? value.toString() : value;
}

function safeStringify(value) {
    return JSON.stringify(value, bigIntReplacer);
}

/**
 * Null-guarded scroll used when loadMore finishes.
 * currentOffset() can be undefined even when the scroller object exists.
 */
function scrollAfterLoadMore(scroller, footerHeight) {
    const offset = scroller == null ? undefined : scroller.currentOffset();
    if (offset == null || scroller == null) {
        return false;
    }
    scroller.scrollTo({
        xOffset: 0,
        yOffset: offset.yOffset + footerHeight,
    });
    return true;
}

module.exports = {
    bigIntReplacer,
    safeStringify,
    scrollAfterLoadMore,
    INVALID_TIMEOUT_ID: -1,
};
