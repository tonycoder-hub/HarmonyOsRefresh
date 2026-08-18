'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const {
    bigIntReplacer,
    safeStringify,
    scrollAfterLoadMore,
    INVALID_TIMEOUT_ID,
} = require('../main/ets/utils/SafeJson.js');

function testTimerDefaultIsMinusOne() {
    assert.strictEqual(INVALID_TIMEOUT_ID, -1);
    const floorSrc = fs.readFileSync(
        path.join(__dirname, '../main/ets/floor/FloorRefreshLayout.js'),
        'utf8'
    );
    assert.match(
        floorSrc,
        /this\._privateEndRefreshTimeout = -1;/,
        '#293: FloorRefreshLayout timer default must be -1'
    );
    assert.doesNotMatch(
        floorSrc,
        /this\._privateEndRefreshTimeout = 0;/,
        '#293: FloorRefreshLayout must not default the timer to 0'
    );
}

function testBigIntReplacer() {
    const payload = { id: 1n, name: 'item' };
    assert.throws(() => JSON.stringify(payload), /BigInt/);
    assert.strictEqual(safeStringify(payload), '{"id":"1","name":"item"}');
    assert.strictEqual(bigIntReplacer('id', 10n), '10');
    assert.strictEqual(bigIntReplacer('id', 10), 10);

    const listSrc = fs.readFileSync(
        path.join(__dirname, '../main/ets/ListView.js'),
        'utf8'
    );
    assert.match(listSrc, /function bigIntReplacer/);
    assert.match(listSrc, /JSON\.stringify\(\w+, bigIntReplacer\)/);
}

function testLoadMoreNullGuard() {
    assert.strictEqual(scrollAfterLoadMore(undefined, 80), false);
    assert.strictEqual(scrollAfterLoadMore(null, 80), false);
    assert.strictEqual(scrollAfterLoadMore({ currentOffset: () => undefined, scrollTo() {} }, 80), false);

    let scrolled = null;
    const scroller = {
        currentOffset: () => ({ xOffset: 0, yOffset: 120 }),
        scrollTo(value) {
            scrolled = value;
        },
    };
    assert.strictEqual(scrollAfterLoadMore(scroller, 40), true);
    assert.deepStrictEqual(scrolled, { xOffset: 0, yOffset: 160 });

    const refreshSrc = fs.readFileSync(
        path.join(__dirname, '../main/ets/RefreshLayout.js'),
        'utf8'
    );
    assert.match(refreshSrc, /const contentOffset = this\.contentScroller\?\.currentOffset\(\);/);
    assert.match(refreshSrc, /const childOffset = this\.childScroller\?\.currentOffset\(\);/);
    assert.match(refreshSrc, /if \(contentOffset\)/);
    assert.match(refreshSrc, /if \(childOffset\)/);
}

testTimerDefaultIsMinusOne();
testBigIntReplacer();
testLoadMoreNullGuard();
console.log('bugfixes.test.js: all tests passed');
