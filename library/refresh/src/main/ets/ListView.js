if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
import { ListAttr } from './attribute/ListAttr';
import { ListItemAttr } from './attribute/ListItemAttr';
import { RefreshAttr } from './attribute/RefreshAttr';
import { SlideMenuAttr } from './attribute/SlideMenuAttr';
import { RefreshLayoutStatus } from './constants/RefreshLayoutStatus';
import { RefreshPositionEnum } from './constants/RefreshPositionEnum';
import { DataController } from './controller/DataController';
import { RefreshController } from './controller/RefreshController';
import { RefreshDataSource } from './model/RefreshDataSource';
import { RefreshLayout } from './RefreshLayout';
function bigIntReplacer(_key, value) {
    return typeof value === 'bigint' ? value.toString() : value;
}
export class ListView extends ViewPU {
    constructor(o20, p20, q20, r20 = -1, s20 = undefined, t20) {
        super(o20, q20, r20, t20);
        if (typeof s20 === "function") {
            this.paramsGenerator_ = s20;
        }
        this.itemLayout = undefined;
        this.headerRefreshLayout = undefined;
        this.footerLoadLayout = undefined;
        this.itemHeaderLayout = undefined;
        this.itemFooterLayout = undefined;
        this.controller = new RefreshController();
        this.dataController = new DataController();
        this.__items = new SynchedPropertyObjectOneWayPU(p20.items, this, "items");
        this.__isScrollSpring = new ObservedPropertySimplePU(true, this, "isScrollSpring");
        this.__maxRefreshSpringDistance = new SynchedPropertySimpleOneWayPU(p20.maxRefreshSpringDistance, this, "maxRefreshSpringDistance");
        this.__maxLoadSpringDistance = new SynchedPropertySimpleOneWayPU(p20.maxLoadSpringDistance, this, "maxLoadSpringDistance");
        this.onRefresh = undefined;
        this.onLoadMore = undefined;
        this.__enableRefresh = new SynchedPropertySimpleOneWayPU(p20.enableRefresh, this, "enableRefresh");
        this.__enableLoadMore = new SynchedPropertySimpleOneWayPU(p20.enableLoadMore, this, "enableLoadMore");
        this._privateRefreshAttr = new RefreshAttr();
        this.refreshAttribute = undefined;
        this._privateListAttr = new ListAttr();
        this.listAttribute = undefined;
        this._privateListItemAttr = new ListItemAttr();
        this.listItemAttribute = undefined;
        this.isLazyData = false;
        this.lazyCachedCount = 1;
        this.__lazyDataSource = new ObservedPropertyObjectPU(undefined, this, "lazyDataSource");
        this.onLazyDataSource = undefined;
        this.refreshHeaderAttribute = undefined;
        this.loadMoreFooterAttribute = undefined;
        this.isKeyGeneratorIndex = false;
        this.slideRightMenuLayout = undefined;
        this._privateSlideMenuAttr = new SlideMenuAttr();
        this.slideMenuAttr = undefined;
        this.__initialIndex = new SynchedPropertySimpleOneWayPU(p20.initialIndex, this, "initialIndex");
        this.scroller = new Scroller();
        this.emptyLayout = undefined;
        this.errorLayout = undefined;
        this.loadingLayout = undefined;
        this.__showEmptyLayout = new SynchedPropertySimpleOneWayPU(p20.showEmptyLayout, this, "showEmptyLayout");
        this.__showErrorLayout = new SynchedPropertySimpleOneWayPU(p20.showErrorLayout, this, "showErrorLayout");
        this.__showLoadingLayout = new SynchedPropertySimpleOneWayPU(p20.showLoadingLayout, this, "showLoadingLayout");
        this.swipeLeftMenuLayout = undefined;
        this.swipeRightMenuLayout = undefined;
        this.groupSwipeLeftMenuLayout = undefined;
        this.groupSwipeRightMenuLayout = undefined;
        this.swipeRightAreaDistance = undefined;
        this.swipeLeftAreaDistance = undefined;
        this.onSwipeLeftStateChange = undefined;
        this.onSwipeRightStateChange = undefined;
        this.onSwipeOffsetChange = undefined;
        this.__isSwipeDelete = new SynchedPropertySimpleOneWayPU(p20.isSwipeDelete, this, "isSwipeDelete");
        this.isDeleteReloadIndex = false;
        this._privateIsItemGroup = false;
        this.__itemGroupData = new SynchedPropertyObjectOneWayPU(p20.itemGroupData, this, "itemGroupData");
        this.itemGroupHeader = undefined;
        this.onScroll = undefined;
        this.onScrollTouch = undefined;
        this.onScrollStart = undefined;
        this.onScrollStop = undefined;
        this.onScrollTouchEvent = undefined;
        this.onReachStart = undefined;
        this.onReachEnd = undefined;
        this.onRefreshScrollEdge = undefined;
        this.onRefreshScrollToIndex = undefined;
        this.onScrollDirection = undefined;
        this.onRefreshAreaChange = undefined;
        this.onHeadAreaChange = undefined;
        this.___privateRefreshLayoutStatus = new SynchedPropertySimpleOneWayPU(p20._privateRefreshLayoutStatus, this, "_privateRefreshLayoutStatus");
        this.__refreshPosition = new SynchedPropertySimpleOneWayPU(p20.refreshPosition, this, "refreshPosition");
        this.__listNestedScroll = new SynchedPropertyObjectOneWayPU(p20.listNestedScroll, this, "listNestedScroll");
        this.__isRefreshSticky = new SynchedPropertySimpleOneWayPU(p20.isRefreshSticky, this, "isRefreshSticky");
        this.__refreshStickyPosition = new SynchedPropertySimpleOneWayPU(p20.refreshStickyPosition, this, "refreshStickyPosition");
        this.__useMarkStickyPosition = new SynchedPropertySimpleOneWayPU(p20.useMarkStickyPosition, this, "useMarkStickyPosition");
        this.onListRefreshPosition = undefined;
        this.isFirstLoadData = true;
        this.autoShowEmptyLayout = false;
        this.__enableScrollInteraction = new SynchedPropertySimpleOneWayPU(p20.enableScrollInteraction, this, "enableScrollInteraction");
        this.refreshOnScroll = undefined;
        this.onContentScroller = undefined;
        this.___privateItemHeight = new ObservedPropertySimplePU(0, this, "_privateItemHeight");
        this._privateContentScroller = new Scroller();
        this._privateIsPosition = true;
        this.prohibitRefresh = false;
        this.__groupNoSticky = new SynchedPropertySimpleOneWayPU(p20.groupNoSticky, this, "groupNoSticky");
        this.onScrollDistance = undefined;
        this.space = undefined;
        this.isNeedGroupIndex = false;
        this.itemGroupIndexLayout = undefined;
        this.slideDisplayLoadData = false;
        this.isNeedLoadRebound = true;
        this.isPullUpProhibitTouch = true;
        this.isPullDownProhibitTouch = true;
        this.__isAdaptiveHeight = new SynchedPropertySimpleOneWayPU(p20.isAdaptiveHeight, this, "isAdaptiveHeight");
        this.__refreshHeight = new SynchedPropertyObjectOneWayPU(p20.refreshHeight, this, "refreshHeight");
        this.__isEnableRefreshSpring = new SynchedPropertySimpleOneWayPU(p20.isEnableRefreshSpring, this, "isEnableRefreshSpring");
        this.__isEnableLoadMoreSpring = new SynchedPropertySimpleOneWayPU(p20.isEnableLoadMoreSpring, this, "isEnableLoadMoreSpring");
        this.__isAutoLoadMoreData = new SynchedPropertySimpleOneWayPU(p20.isAutoLoadMoreData, this, "isAutoLoadMoreData");
        this._slidPanOption = new PanGestureOptions({ direction: PanDirection.Left | PanDirection.Right });
        this.___privateSlideRightOffset = new ObservedPropertyObjectPU([], this, "_privateSlideRightOffset");
        this.___privateSlideEndPosition = new ObservedPropertySimplePU(0, this, "_privateSlideEndPosition");
        this.__actionStartX = new ObservedPropertySimplePU(0, this, "actionStartX");
        this.setInitiallyProvidedValue(p20);
        this.declareWatch("items", this.changeData);
        this.declareWatch("lazyDataSource", this.changeLazyData);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(n20) {
        if (n20.itemLayout !== undefined) {
            this.itemLayout = n20.itemLayout;
        }
        if (n20.headerRefreshLayout !== undefined) {
            this.headerRefreshLayout = n20.headerRefreshLayout;
        }
        if (n20.footerLoadLayout !== undefined) {
            this.footerLoadLayout = n20.footerLoadLayout;
        }
        if (n20.itemHeaderLayout !== undefined) {
            this.itemHeaderLayout = n20.itemHeaderLayout;
        }
        if (n20.itemFooterLayout !== undefined) {
            this.itemFooterLayout = n20.itemFooterLayout;
        }
        if (n20.controller !== undefined) {
            this.controller = n20.controller;
        }
        if (n20.dataController !== undefined) {
            this.dataController = n20.dataController;
        }
        if (n20.items === undefined) {
            this.__items.set([]);
        }
        if (n20.isScrollSpring !== undefined) {
            this.isScrollSpring = n20.isScrollSpring;
        }
        if (n20.maxRefreshSpringDistance === undefined) {
            this.__maxRefreshSpringDistance.set(-1);
        }
        if (n20.maxLoadSpringDistance === undefined) {
            this.__maxLoadSpringDistance.set(-1);
        }
        if (n20.onRefresh !== undefined) {
            this.onRefresh = n20.onRefresh;
        }
        if (n20.onLoadMore !== undefined) {
            this.onLoadMore = n20.onLoadMore;
        }
        if (n20.enableRefresh === undefined) {
            this.__enableRefresh.set(true);
        }
        if (n20.enableLoadMore === undefined) {
            this.__enableLoadMore.set(true);
        }
        if (n20._privateRefreshAttr !== undefined) {
            this._privateRefreshAttr = n20._privateRefreshAttr;
        }
        if (n20.refreshAttribute !== undefined) {
            this.refreshAttribute = n20.refreshAttribute;
        }
        if (n20._privateListAttr !== undefined) {
            this._privateListAttr = n20._privateListAttr;
        }
        if (n20.listAttribute !== undefined) {
            this.listAttribute = n20.listAttribute;
        }
        if (n20._privateListItemAttr !== undefined) {
            this._privateListItemAttr = n20._privateListItemAttr;
        }
        if (n20.listItemAttribute !== undefined) {
            this.listItemAttribute = n20.listItemAttribute;
        }
        if (n20.isLazyData !== undefined) {
            this.isLazyData = n20.isLazyData;
        }
        if (n20.lazyCachedCount !== undefined) {
            this.lazyCachedCount = n20.lazyCachedCount;
        }
        if (n20.lazyDataSource !== undefined) {
            this.lazyDataSource = n20.lazyDataSource;
        }
        if (n20.onLazyDataSource !== undefined) {
            this.onLazyDataSource = n20.onLazyDataSource;
        }
        if (n20.refreshHeaderAttribute !== undefined) {
            this.refreshHeaderAttribute = n20.refreshHeaderAttribute;
        }
        if (n20.loadMoreFooterAttribute !== undefined) {
            this.loadMoreFooterAttribute = n20.loadMoreFooterAttribute;
        }
        if (n20.isKeyGeneratorIndex !== undefined) {
            this.isKeyGeneratorIndex = n20.isKeyGeneratorIndex;
        }
        if (n20.slideRightMenuLayout !== undefined) {
            this.slideRightMenuLayout = n20.slideRightMenuLayout;
        }
        if (n20._privateSlideMenuAttr !== undefined) {
            this._privateSlideMenuAttr = n20._privateSlideMenuAttr;
        }
        if (n20.slideMenuAttr !== undefined) {
            this.slideMenuAttr = n20.slideMenuAttr;
        }
        if (n20.initialIndex === undefined) {
            this.__initialIndex.set(0);
        }
        if (n20.scroller !== undefined) {
            this.scroller = n20.scroller;
        }
        if (n20.emptyLayout !== undefined) {
            this.emptyLayout = n20.emptyLayout;
        }
        if (n20.errorLayout !== undefined) {
            this.errorLayout = n20.errorLayout;
        }
        if (n20.loadingLayout !== undefined) {
            this.loadingLayout = n20.loadingLayout;
        }
        if (n20.showEmptyLayout === undefined) {
            this.__showEmptyLayout.set(false);
        }
        if (n20.showErrorLayout === undefined) {
            this.__showErrorLayout.set(false);
        }
        if (n20.showLoadingLayout === undefined) {
            this.__showLoadingLayout.set(false);
        }
        if (n20.swipeLeftMenuLayout !== undefined) {
            this.swipeLeftMenuLayout = n20.swipeLeftMenuLayout;
        }
        if (n20.swipeRightMenuLayout !== undefined) {
            this.swipeRightMenuLayout = n20.swipeRightMenuLayout;
        }
        if (n20.groupSwipeLeftMenuLayout !== undefined) {
            this.groupSwipeLeftMenuLayout = n20.groupSwipeLeftMenuLayout;
        }
        if (n20.groupSwipeRightMenuLayout !== undefined) {
            this.groupSwipeRightMenuLayout = n20.groupSwipeRightMenuLayout;
        }
        if (n20.swipeRightAreaDistance !== undefined) {
            this.swipeRightAreaDistance = n20.swipeRightAreaDistance;
        }
        if (n20.swipeLeftAreaDistance !== undefined) {
            this.swipeLeftAreaDistance = n20.swipeLeftAreaDistance;
        }
        if (n20.onSwipeLeftStateChange !== undefined) {
            this.onSwipeLeftStateChange = n20.onSwipeLeftStateChange;
        }
        if (n20.onSwipeRightStateChange !== undefined) {
            this.onSwipeRightStateChange = n20.onSwipeRightStateChange;
        }
        if (n20.onSwipeOffsetChange !== undefined) {
            this.onSwipeOffsetChange = n20.onSwipeOffsetChange;
        }
        if (n20.isSwipeDelete === undefined) {
            this.__isSwipeDelete.set(false);
        }
        if (n20.isDeleteReloadIndex !== undefined) {
            this.isDeleteReloadIndex = n20.isDeleteReloadIndex;
        }
        if (n20._privateIsItemGroup !== undefined) {
            this._privateIsItemGroup = n20._privateIsItemGroup;
        }
        if (n20.itemGroupData === undefined) {
            this.__itemGroupData.set(undefined);
        }
        if (n20.itemGroupHeader !== undefined) {
            this.itemGroupHeader = n20.itemGroupHeader;
        }
        if (n20.onScroll !== undefined) {
            this.onScroll = n20.onScroll;
        }
        if (n20.onScrollTouch !== undefined) {
            this.onScrollTouch = n20.onScrollTouch;
        }
        if (n20.onScrollStart !== undefined) {
            this.onScrollStart = n20.onScrollStart;
        }
        if (n20.onScrollStop !== undefined) {
            this.onScrollStop = n20.onScrollStop;
        }
        if (n20.onScrollTouchEvent !== undefined) {
            this.onScrollTouchEvent = n20.onScrollTouchEvent;
        }
        if (n20.onReachStart !== undefined) {
            this.onReachStart = n20.onReachStart;
        }
        if (n20.onReachEnd !== undefined) {
            this.onReachEnd = n20.onReachEnd;
        }
        if (n20.onRefreshScrollEdge !== undefined) {
            this.onRefreshScrollEdge = n20.onRefreshScrollEdge;
        }
        if (n20.onRefreshScrollToIndex !== undefined) {
            this.onRefreshScrollToIndex = n20.onRefreshScrollToIndex;
        }
        if (n20.onScrollDirection !== undefined) {
            this.onScrollDirection = n20.onScrollDirection;
        }
        if (n20.onRefreshAreaChange !== undefined) {
            this.onRefreshAreaChange = n20.onRefreshAreaChange;
        }
        if (n20.onHeadAreaChange !== undefined) {
            this.onHeadAreaChange = n20.onHeadAreaChange;
        }
        if (n20._privateRefreshLayoutStatus === undefined) {
            this.___privateRefreshLayoutStatus.set(RefreshLayoutStatus.Finish);
        }
        if (n20.refreshPosition === undefined) {
            this.__refreshPosition.set(RefreshPositionEnum.TOP);
        }
        if (n20.listNestedScroll === undefined) {
            this.__listNestedScroll.set({
                scrollForward: NestedScrollMode.PARENT_FIRST,
                scrollBackward: NestedScrollMode.PARENT_FIRST
            });
        }
        if (n20.isRefreshSticky === undefined) {
            this.__isRefreshSticky.set(false);
        }
        if (n20.refreshStickyPosition === undefined) {
            this.__refreshStickyPosition.set(undefined);
        }
        if (n20.useMarkStickyPosition === undefined) {
            this.__useMarkStickyPosition.set(undefined);
        }
        if (n20.onListRefreshPosition !== undefined) {
            this.onListRefreshPosition = n20.onListRefreshPosition;
        }
        if (n20.isFirstLoadData !== undefined) {
            this.isFirstLoadData = n20.isFirstLoadData;
        }
        if (n20.autoShowEmptyLayout !== undefined) {
            this.autoShowEmptyLayout = n20.autoShowEmptyLayout;
        }
        if (n20.enableScrollInteraction === undefined) {
            this.__enableScrollInteraction.set(true);
        }
        if (n20.refreshOnScroll !== undefined) {
            this.refreshOnScroll = n20.refreshOnScroll;
        }
        if (n20.onContentScroller !== undefined) {
            this.onContentScroller = n20.onContentScroller;
        }
        if (n20._privateItemHeight !== undefined) {
            this._privateItemHeight = n20._privateItemHeight;
        }
        if (n20._privateContentScroller !== undefined) {
            this._privateContentScroller = n20._privateContentScroller;
        }
        if (n20._privateIsPosition !== undefined) {
            this._privateIsPosition = n20._privateIsPosition;
        }
        if (n20.prohibitRefresh !== undefined) {
            this.prohibitRefresh = n20.prohibitRefresh;
        }
        if (n20.groupNoSticky === undefined) {
            this.__groupNoSticky.set(false);
        }
        if (n20.onScrollDistance !== undefined) {
            this.onScrollDistance = n20.onScrollDistance;
        }
        if (n20.space !== undefined) {
            this.space = n20.space;
        }
        if (n20.isNeedGroupIndex !== undefined) {
            this.isNeedGroupIndex = n20.isNeedGroupIndex;
        }
        if (n20.itemGroupIndexLayout !== undefined) {
            this.itemGroupIndexLayout = n20.itemGroupIndexLayout;
        }
        if (n20.slideDisplayLoadData !== undefined) {
            this.slideDisplayLoadData = n20.slideDisplayLoadData;
        }
        if (n20.isNeedLoadRebound !== undefined) {
            this.isNeedLoadRebound = n20.isNeedLoadRebound;
        }
        if (n20.isPullUpProhibitTouch !== undefined) {
            this.isPullUpProhibitTouch = n20.isPullUpProhibitTouch;
        }
        if (n20.isPullDownProhibitTouch !== undefined) {
            this.isPullDownProhibitTouch = n20.isPullDownProhibitTouch;
        }
        if (n20.isAdaptiveHeight === undefined) {
            this.__isAdaptiveHeight.set(false);
        }
        if (n20.refreshHeight === undefined) {
            this.__refreshHeight.set(-1);
        }
        if (n20.isEnableRefreshSpring === undefined) {
            this.__isEnableRefreshSpring.set(false);
        }
        if (n20.isEnableLoadMoreSpring === undefined) {
            this.__isEnableLoadMoreSpring.set(false);
        }
        if (n20.isAutoLoadMoreData === undefined) {
            this.__isAutoLoadMoreData.set(false);
        }
        if (n20._slidPanOption !== undefined) {
            this._slidPanOption = n20._slidPanOption;
        }
        if (n20._privateSlideRightOffset !== undefined) {
            this._privateSlideRightOffset = n20._privateSlideRightOffset;
        }
        if (n20._privateSlideEndPosition !== undefined) {
            this._privateSlideEndPosition = n20._privateSlideEndPosition;
        }
        if (n20.actionStartX !== undefined) {
            this.actionStartX = n20.actionStartX;
        }
    }
    updateStateVars(m20) {
        this.__items.reset(m20.items);
        this.__maxRefreshSpringDistance.reset(m20.maxRefreshSpringDistance);
        this.__maxLoadSpringDistance.reset(m20.maxLoadSpringDistance);
        this.__enableRefresh.reset(m20.enableRefresh);
        this.__enableLoadMore.reset(m20.enableLoadMore);
        this.__initialIndex.reset(m20.initialIndex);
        this.__showEmptyLayout.reset(m20.showEmptyLayout);
        this.__showErrorLayout.reset(m20.showErrorLayout);
        this.__showLoadingLayout.reset(m20.showLoadingLayout);
        this.__isSwipeDelete.reset(m20.isSwipeDelete);
        this.__itemGroupData.reset(m20.itemGroupData);
        this.___privateRefreshLayoutStatus.reset(m20._privateRefreshLayoutStatus);
        this.__refreshPosition.reset(m20.refreshPosition);
        this.__listNestedScroll.reset(m20.listNestedScroll);
        this.__isRefreshSticky.reset(m20.isRefreshSticky);
        this.__refreshStickyPosition.reset(m20.refreshStickyPosition);
        this.__useMarkStickyPosition.reset(m20.useMarkStickyPosition);
        this.__enableScrollInteraction.reset(m20.enableScrollInteraction);
        this.__groupNoSticky.reset(m20.groupNoSticky);
        this.__isAdaptiveHeight.reset(m20.isAdaptiveHeight);
        this.__refreshHeight.reset(m20.refreshHeight);
        this.__isEnableRefreshSpring.reset(m20.isEnableRefreshSpring);
        this.__isEnableLoadMoreSpring.reset(m20.isEnableLoadMoreSpring);
        this.__isAutoLoadMoreData.reset(m20.isAutoLoadMoreData);
    }
    purgeVariableDependenciesOnElmtId(l20) {
        this.__items.purgeDependencyOnElmtId(l20);
        this.__isScrollSpring.purgeDependencyOnElmtId(l20);
        this.__maxRefreshSpringDistance.purgeDependencyOnElmtId(l20);
        this.__maxLoadSpringDistance.purgeDependencyOnElmtId(l20);
        this.__enableRefresh.purgeDependencyOnElmtId(l20);
        this.__enableLoadMore.purgeDependencyOnElmtId(l20);
        this.__lazyDataSource.purgeDependencyOnElmtId(l20);
        this.__initialIndex.purgeDependencyOnElmtId(l20);
        this.__showEmptyLayout.purgeDependencyOnElmtId(l20);
        this.__showErrorLayout.purgeDependencyOnElmtId(l20);
        this.__showLoadingLayout.purgeDependencyOnElmtId(l20);
        this.__isSwipeDelete.purgeDependencyOnElmtId(l20);
        this.__itemGroupData.purgeDependencyOnElmtId(l20);
        this.___privateRefreshLayoutStatus.purgeDependencyOnElmtId(l20);
        this.__refreshPosition.purgeDependencyOnElmtId(l20);
        this.__listNestedScroll.purgeDependencyOnElmtId(l20);
        this.__isRefreshSticky.purgeDependencyOnElmtId(l20);
        this.__refreshStickyPosition.purgeDependencyOnElmtId(l20);
        this.__useMarkStickyPosition.purgeDependencyOnElmtId(l20);
        this.__enableScrollInteraction.purgeDependencyOnElmtId(l20);
        this.___privateItemHeight.purgeDependencyOnElmtId(l20);
        this.__groupNoSticky.purgeDependencyOnElmtId(l20);
        this.__isAdaptiveHeight.purgeDependencyOnElmtId(l20);
        this.__refreshHeight.purgeDependencyOnElmtId(l20);
        this.__isEnableRefreshSpring.purgeDependencyOnElmtId(l20);
        this.__isEnableLoadMoreSpring.purgeDependencyOnElmtId(l20);
        this.__isAutoLoadMoreData.purgeDependencyOnElmtId(l20);
        this.___privateSlideRightOffset.purgeDependencyOnElmtId(l20);
        this.___privateSlideEndPosition.purgeDependencyOnElmtId(l20);
        this.__actionStartX.purgeDependencyOnElmtId(l20);
    }
    aboutToBeDeleted() {
        this.__items.aboutToBeDeleted();
        this.__isScrollSpring.aboutToBeDeleted();
        this.__maxRefreshSpringDistance.aboutToBeDeleted();
        this.__maxLoadSpringDistance.aboutToBeDeleted();
        this.__enableRefresh.aboutToBeDeleted();
        this.__enableLoadMore.aboutToBeDeleted();
        this.__lazyDataSource.aboutToBeDeleted();
        this.__initialIndex.aboutToBeDeleted();
        this.__showEmptyLayout.aboutToBeDeleted();
        this.__showErrorLayout.aboutToBeDeleted();
        this.__showLoadingLayout.aboutToBeDeleted();
        this.__isSwipeDelete.aboutToBeDeleted();
        this.__itemGroupData.aboutToBeDeleted();
        this.___privateRefreshLayoutStatus.aboutToBeDeleted();
        this.__refreshPosition.aboutToBeDeleted();
        this.__listNestedScroll.aboutToBeDeleted();
        this.__isRefreshSticky.aboutToBeDeleted();
        this.__refreshStickyPosition.aboutToBeDeleted();
        this.__useMarkStickyPosition.aboutToBeDeleted();
        this.__enableScrollInteraction.aboutToBeDeleted();
        this.___privateItemHeight.aboutToBeDeleted();
        this.__groupNoSticky.aboutToBeDeleted();
        this.__isAdaptiveHeight.aboutToBeDeleted();
        this.__refreshHeight.aboutToBeDeleted();
        this.__isEnableRefreshSpring.aboutToBeDeleted();
        this.__isEnableLoadMoreSpring.aboutToBeDeleted();
        this.__isAutoLoadMoreData.aboutToBeDeleted();
        this.___privateSlideRightOffset.aboutToBeDeleted();
        this.___privateSlideEndPosition.aboutToBeDeleted();
        this.__actionStartX.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    get items() {
        return this.__items.get();
    }
    set items(k20) {
        this.__items.set(k20);
    }
    get isScrollSpring() {
        return this.__isScrollSpring.get();
    }
    set isScrollSpring(j20) {
        this.__isScrollSpring.set(j20);
    }
    get maxRefreshSpringDistance() {
        return this.__maxRefreshSpringDistance.get();
    }
    set maxRefreshSpringDistance(i20) {
        this.__maxRefreshSpringDistance.set(i20);
    }
    get maxLoadSpringDistance() {
        return this.__maxLoadSpringDistance.get();
    }
    set maxLoadSpringDistance(h20) {
        this.__maxLoadSpringDistance.set(h20);
    }
    get enableRefresh() {
        return this.__enableRefresh.get();
    }
    set enableRefresh(g20) {
        this.__enableRefresh.set(g20);
    }
    get enableLoadMore() {
        return this.__enableLoadMore.get();
    }
    set enableLoadMore(f20) {
        this.__enableLoadMore.set(f20);
    }
    get lazyDataSource() {
        return this.__lazyDataSource.get();
    }
    set lazyDataSource(e20) {
        this.__lazyDataSource.set(e20);
    }
    get initialIndex() {
        return this.__initialIndex.get();
    }
    set initialIndex(d20) {
        this.__initialIndex.set(d20);
    }
    get showEmptyLayout() {
        return this.__showEmptyLayout.get();
    }
    set showEmptyLayout(c20) {
        this.__showEmptyLayout.set(c20);
    }
    get showErrorLayout() {
        return this.__showErrorLayout.get();
    }
    set showErrorLayout(b20) {
        this.__showErrorLayout.set(b20);
    }
    get showLoadingLayout() {
        return this.__showLoadingLayout.get();
    }
    set showLoadingLayout(a20) {
        this.__showLoadingLayout.set(a20);
    }
    get isSwipeDelete() {
        return this.__isSwipeDelete.get();
    }
    set isSwipeDelete(z19) {
        this.__isSwipeDelete.set(z19);
    }
    get itemGroupData() {
        return this.__itemGroupData.get();
    }
    set itemGroupData(y19) {
        this.__itemGroupData.set(y19);
    }
    get _privateRefreshLayoutStatus() {
        return this.___privateRefreshLayoutStatus.get();
    }
    set _privateRefreshLayoutStatus(x19) {
        this.___privateRefreshLayoutStatus.set(x19);
    }
    get refreshPosition() {
        return this.__refreshPosition.get();
    }
    set refreshPosition(w19) {
        this.__refreshPosition.set(w19);
    }
    get listNestedScroll() {
        return this.__listNestedScroll.get();
    }
    set listNestedScroll(v19) {
        this.__listNestedScroll.set(v19);
    }
    get isRefreshSticky() {
        return this.__isRefreshSticky.get();
    }
    set isRefreshSticky(u19) {
        this.__isRefreshSticky.set(u19);
    }
    get refreshStickyPosition() {
        return this.__refreshStickyPosition.get();
    }
    set refreshStickyPosition(t19) {
        this.__refreshStickyPosition.set(t19);
    }
    get useMarkStickyPosition() {
        return this.__useMarkStickyPosition.get();
    }
    set useMarkStickyPosition(s19) {
        this.__useMarkStickyPosition.set(s19);
    }
    get enableScrollInteraction() {
        return this.__enableScrollInteraction.get();
    }
    set enableScrollInteraction(r19) {
        this.__enableScrollInteraction.set(r19);
    }
    get _privateItemHeight() {
        return this.___privateItemHeight.get();
    }
    set _privateItemHeight(q19) {
        this.___privateItemHeight.set(q19);
    }
    get groupNoSticky() {
        return this.__groupNoSticky.get();
    }
    set groupNoSticky(p19) {
        this.__groupNoSticky.set(p19);
    }
    get isAdaptiveHeight() {
        return this.__isAdaptiveHeight.get();
    }
    set isAdaptiveHeight(o19) {
        this.__isAdaptiveHeight.set(o19);
    }
    get refreshHeight() {
        return this.__refreshHeight.get();
    }
    set refreshHeight(n19) {
        this.__refreshHeight.set(n19);
    }
    get isEnableRefreshSpring() {
        return this.__isEnableRefreshSpring.get();
    }
    set isEnableRefreshSpring(m19) {
        this.__isEnableRefreshSpring.set(m19);
    }
    get isEnableLoadMoreSpring() {
        return this.__isEnableLoadMoreSpring.get();
    }
    set isEnableLoadMoreSpring(l19) {
        this.__isEnableLoadMoreSpring.set(l19);
    }
    get isAutoLoadMoreData() {
        return this.__isAutoLoadMoreData.get();
    }
    set isAutoLoadMoreData(k19) {
        this.__isAutoLoadMoreData.set(k19);
    }
    aboutToAppear() {
        if (this.itemGroupData != undefined) {
            this._privateIsItemGroup = true;
        }
        if (this.refreshAttribute != null) {
            this.refreshAttribute(this._privateRefreshAttr);
        }
        if (this.listAttribute != null) {
            this.listAttribute(this._privateListAttr);
        }
        if (this.listItemAttribute != null) {
            this.listItemAttribute(this._privateListItemAttr);
        }
        if (this.slideMenuAttr != null) {
            this.slideMenuAttr(this._privateSlideMenuAttr);
        }
        if (this.onLazyDataSource != undefined) {
            this.isLazyData = true;
            this.lazyDataSource = new RefreshDataSource();
            this.lazyDataSource.initData(this.items);
            this.lazyDataSource.refreshArrayCallback((j19) => {
                this.items = j19;
            });
            this.onLazyDataSource(this.lazyDataSource);
        }
        else {
            this.isLazyData = this.lazyDataSource != undefined;
        }
        if (this.slideRightMenuLayout != undefined) {
            let h19 = this.items.length;
            if (this.isLazyData) {
                h19 = this.lazyDataSource.totalCount();
            }
            for (let i19 = 0; i19 < h19; i19++) {
                this._privateSlideRightOffset.push(0);
            }
        }
        if (!this.isLazyData && this.dataController != null) {
            this.dataController.init(this.items);
            this.dataController.refreshArrayCallback((g19) => {
                this.items = g19;
            });
        }
    }
    changeData() {
        this._privateSlideRightOffset[this.dataController.getDeletePosition()] = 0;
        this.dataController.refreshArray(this.items);
        if (this.autoShowEmptyLayout && this.items != undefined) {
            this.showEmptyLayout = this.items.length == 0;
        }
    }
    changeLazyData() {
        if (this.lazyDataSource != undefined && this.autoShowEmptyLayout) {
            this.showEmptyLayout = this.lazyDataSource.totalCount() == 0;
        }
    }
    itemRefreshForEach(n18, o18 = null) {
        this.observeComponentCreation2((p18, q18) => {
            If.create();
            if (n18.isLazyData) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        const z18 = (d19, e19) => {
                            const f19 = d19;
                            n18.getListItem.bind(this)(n18, n18.lazyDataSource.getData(e19), e19);
                        };
                        const a19 = (b19, c19) => this.isKeyGeneratorIndex ? c19.toString() :
                            JSON.stringify(b19, bigIntReplacer) + "_" + c19;
                        LazyForEach.create("1", this, n18.lazyDataSource, z18, a19);
                        LazyForEach.pop();
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((r18, s18) => {
                        ForEach.create();
                        const t18 = (w18, x18) => {
                            const y18 = w18;
                            n18.getListItem.bind(this)(n18, n18.items[x18], x18);
                        };
                        this.forEachUpdateFunction(r18, n18.items, t18, (u18, v18) => n18.isKeyGeneratorIndex ? v18.toString() :
                            JSON.stringify(u18, bigIntReplacer) + "_" + v18, true, true);
                    }, ForEach);
                    ForEach.pop();
                });
            }
        }, If);
        If.pop();
    }
    listRefreshLayout(h17, i17 = null) {
        this.observeComponentCreation2((f18, g18) => {
            List.create({ space: h17.space, initialIndex: h17.initialIndex, scroller: h17.scroller });
            List.onVisibleAreaChange([0.0, 1.0], (l18, m18) => {
                if (h17._privateListAttr.onVisibleAreaChange != undefined) {
                    h17._privateListAttr.onVisibleAreaChange(l18, m18);
                }
            });
            List.enableScrollInteraction(h17.enableScrollInteraction);
            List.onScroll(h17._privateListAttr.onScroll);
            List.onScrollStart(h17._privateListAttr.onScrollStart);
            List.onScrollStop(h17._privateListAttr.onScrollStop);
            List.onWillScroll(h17._privateListAttr.onWillScroll);
            List.onDidScroll(h17._privateListAttr.onDidScroll);
            List.onReachStart(() => {
                if (h17._privateListAttr.onReachStart != undefined) {
                    h17._privateListAttr.onReachStart();
                }
                h17.refreshPosition = RefreshPositionEnum.TOP;
                if (this.onListRefreshPosition != undefined) {
                    this.onListRefreshPosition(h17.refreshPosition);
                }
            });
            List.onReachEnd(() => {
                if (h17._privateListAttr.onReachEnd != undefined) {
                    h17._privateListAttr.onReachEnd();
                }
                h17.refreshPosition = RefreshPositionEnum.BOTTOM;
                if (h17.onListRefreshPosition != undefined) {
                    h17.onListRefreshPosition(h17.refreshPosition);
                }
                this.controller.isScrollBottom = true;
            });
            List.onScrollFrameBegin((k18) => {
                if (h17.isRefreshSticky && h17.refreshPosition == RefreshPositionEnum.BOTTOM && !h17.scroller?.isAtEnd()) {
                    h17.refreshPosition = RefreshPositionEnum.CENTER;
                    if (h17.onListRefreshPosition != undefined) {
                        h17.onListRefreshPosition(h17.refreshPosition);
                    }
                    return;
                }
                if ((h17.refreshPosition == RefreshPositionEnum.TOP && k18 <= 0) ||
                    h17.refreshPosition == RefreshPositionEnum.BOTTOM && k18 >= 0) {
                    return { offsetRemain: k18 };
                }
                h17.refreshPosition = RefreshPositionEnum.CENTER;
                if (this.onListRefreshPosition != undefined) {
                    this.onListRefreshPosition(h17.refreshPosition);
                }
                return { offsetRemain: k18 };
            });
            List.cachedCount(h17.lazyCachedCount);
            List.width(h17._privateListAttr.width);
            List.height(((h17._privateIsItemGroup && !this.groupNoSticky) || h17.isRefreshSticky) ?
                "100%" : h17._privateListAttr.height);
            List.backgroundColor(h17._privateListAttr.backgroundColor);
            List.listDirection(h17._privateListAttr.listDirection);
            List.divider({
                color: h17._privateListAttr.divider.color,
                strokeWidth: h17._privateListAttr.divider.strokeWidth,
                startMargin: h17._privateListAttr.divider.startMargin,
                endMargin: h17._privateListAttr.divider.endMargin
            });
            List.contentEndOffset(h17._privateListAttr.contentEndOffset);
            List.scrollBar(h17._privateListAttr.scrollBar);
            List.edgeEffect(h17._privateListAttr.edgeEffect, h17._privateListAttr.edgeEffectOptions);
            List.onScrollIndex((h18, i18, j18) => {
                if (h17._privateListAttr.onScrollIndex != undefined) {
                    h17._privateListAttr.onScrollIndex(h18, i18, j18);
                }
            });
            List.nestedScroll(ObservedObject.GetRawObject(h17.listNestedScroll));
            List.margin(h17._privateListAttr.margin);
            List.padding(h17._privateListAttr.padding);
            List.sticky(h17._privateIsItemGroup ? (StickyStyle.Header | StickyStyle.Footer) : StickyStyle.None);
            List.lanes(h17._privateListAttr.lanesValue, h17._privateListAttr.lanesGutter);
        }, List);
        this.observeComponentCreation2((j17, k17) => {
            If.create();
            if (h17._privateIsItemGroup && h17.itemGroupData != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((l17, m17) => {
                        ForEach.create();
                        const n17 = (q17, r17) => {
                            const s17 = q17;
                            this.observeComponentCreation2((t17, u17) => {
                                If.create();
                                if (this.itemGroupHeader != undefined) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((d18, e18) => {
                                            ListItemGroup.create({ header: this.itemGroupHeader.bind(this, s17, r17) });
                                        }, ListItemGroup);
                                        this.observeComponentCreation2((v17, w17) => {
                                            ForEach.create();
                                            const x17 = (a18, b18) => {
                                                const c18 = a18;
                                                h17.getListItem.bind(this)(h17, c18, b18, r17);
                                            };
                                            this.forEachUpdateFunction(v17, s17.items, x17, (y17, z17) => h17.isKeyGeneratorIndex ? z17.toString() :
                                                JSON.stringify(y17, bigIntReplacer) + "_" + z17, true, true);
                                        }, ForEach);
                                        ForEach.pop();
                                        ListItemGroup.pop();
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                    });
                                }
                            }, If);
                            If.pop();
                        };
                        this.forEachUpdateFunction(l17, this.itemGroupData, n17, (o17, p17) => JSON.stringify(o17, bigIntReplacer) + "_" + p17, true, true);
                    }, ForEach);
                    ForEach.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    h17.itemRefreshForEach.bind(this)(h17);
                });
            }
        }, If);
        If.pop();
        List.pop();
    }
    itemRefreshLayout(f17, g17 = null) {
        this.listRefreshLayout.bind(this)(f17);
    }
    initialRender() {
        this.observeComponentCreation2((r16, s16) => {
            If.create();
            if (this.prohibitRefresh) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.itemRefreshLayout.bind(this)(this);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((t16, u16) => {
                            if (u16) {
                                let v16 = new RefreshLayout(this, {
                                    onContentScroller: (e17) => {
                                        if (this.onContentScroller != undefined) {
                                            this.onContentScroller(e17);
                                        }
                                        this._privateContentScroller = e17;
                                    },
                                    isAdaptiveHeight: this.isAdaptiveHeight,
                                    refreshHeight: this.refreshHeight,
                                    controller: this.controller,
                                    onRefresh: this.onRefresh,
                                    onLoadMore: this.onLoadMore,
                                    isEnableRefreshSpring: this.isEnableRefreshSpring,
                                    isEnableLoadMoreSpring: this.isEnableLoadMoreSpring,
                                    itemLayout: () => {
                                        this.itemRefreshLayout(this);
                                    },
                                    parentEdgeEffect: this._privateListAttr.edgeEffect,
                                    itemHeaderLayout: this.itemHeaderLayout,
                                    itemFooterLayout: this.itemFooterLayout,
                                    headerRefreshLayout: this.headerRefreshLayout,
                                    footerLoadLayout: this.footerLoadLayout,
                                    refreshHeaderAttribute: this.refreshHeaderAttribute,
                                    loadMoreFooterAttribute: this.loadMoreFooterAttribute,
                                    enableRefresh: this.enableRefresh,
                                    enableLoadMore: this.enableLoadMore,
                                    parentNestedScroll: this._privateListAttr.parentNestedScroll,
                                    onRefreshScrollEdge: (d17) => {
                                        if (this.onRefreshScrollEdge != undefined) {
                                            this.onRefreshScrollEdge(d17);
                                        }
                                        this.scroller?.scrollEdge(d17);
                                    },
                                    onRefreshScrollToIndex: (c17) => {
                                        if (this.onRefreshScrollToIndex != undefined) {
                                            this.onRefreshScrollToIndex(c17);
                                        }
                                        if (this._privateListAttr.height == undefined) {
                                            this._privateContentScroller.scrollTo({ xOffset: 0, yOffset: this._privateItemHeight * c17 });
                                        }
                                        this.scroller?.scrollToIndex(c17);
                                    },
                                    scrollSpringHeight: this._privateListAttr.scrollSpringHeight,
                                    emptyLayout: this.emptyLayout,
                                    errorLayout: this.errorLayout,
                                    loadingLayout: this.loadingLayout,
                                    showEmptyLayout: this.showEmptyLayout,
                                    showErrorLayout: this.showErrorLayout,
                                    showLoadingLayout: this.showLoadingLayout,
                                    onScroll: this.onScroll,
                                    _privateRefreshLayoutStatus: this._privateRefreshLayoutStatus,
                                    refreshPosition: this.refreshPosition,
                                    useMarkLocation: this._privateIsItemGroup ? true : false,
                                    childScroller: this.scroller,
                                    isScrollSpring: this.isScrollSpring,
                                    maxRefreshSpringDistance: this.maxRefreshSpringDistance,
                                    maxLoadSpringDistance: this.maxLoadSpringDistance,
                                    isRefreshSticky: this.isRefreshSticky,
                                    refreshStickyPosition: this.refreshStickyPosition,
                                    useMarkStickyPosition: this.refreshStickyPosition,
                                    onScrollTouch: this.onScrollTouch,
                                    onScrollStart: this.onScrollStart,
                                    onScrollStop: this.onScrollStop,
                                    onReachStart: this.onReachStart,
                                    onReachEnd: this.onReachEnd,
                                    onScrollTouchEvent: this.onScrollTouchEvent,
                                    onParentAreaChange: this.onRefreshAreaChange,
                                    onScrollDirection: this.onScrollDirection,
                                    onHeadAreaChange: this.onHeadAreaChange,
                                    onStickyNestedScroll: (b17) => {
                                        this.listNestedScroll = b17;
                                    },
                                    onContentScroll: this._privateRefreshAttr.onContentScroll,
                                    onContentDidScroll: this._privateRefreshAttr.onContentDidScroll,
                                    onContentWillScroll: this._privateRefreshAttr.onContentWillScroll,
                                    onContentScrollEdge: this._privateRefreshAttr.onContentScrollEdge,
                                    onContentScrollStart: this._privateRefreshAttr.onContentScrollStart,
                                    onContentScrollTouchEvent: this._privateRefreshAttr.onContentScrollTouchEvent,
                                    onContentScrollStop: this._privateRefreshAttr.onContentScrollStop,
                                    onContentReachStart: this._privateRefreshAttr.onContentReachStart,
                                    onContentReachEnd: this._privateRefreshAttr.onContentReachEnd,
                                    scrollBarState: this._privateListAttr.scrollBar,
                                    groupNoSticky: this.groupNoSticky,
                                    onScrollDistance: this.onScrollDistance,
                                    slideDisplayLoadData: this.slideDisplayLoadData,
                                    isNeedLoadRebound: this.isNeedLoadRebound,
                                    isPullUpProhibitTouch: this.isPullUpProhibitTouch,
                                    isPullDownProhibitTouch: this.isPullDownProhibitTouch,
                                    isListItemGroup: this._privateIsItemGroup,
                                    isChildViewHeightUndefined: this._privateListAttr.height == undefined
                                }, undefined, t16, () => { }, { page: "refresh/src/main/ets/ListView.ets", line: 335, col: 7 });
                                ViewPU.create(v16);
                                let w16 = () => {
                                    return {
                                        onContentScroller: (a17) => {
                                            if (this.onContentScroller != undefined) {
                                                this.onContentScroller(a17);
                                            }
                                            this._privateContentScroller = a17;
                                        },
                                        isAdaptiveHeight: this.isAdaptiveHeight,
                                        refreshHeight: this.refreshHeight,
                                        controller: this.controller,
                                        onRefresh: this.onRefresh,
                                        onLoadMore: this.onLoadMore,
                                        isEnableRefreshSpring: this.isEnableRefreshSpring,
                                        isEnableLoadMoreSpring: this.isEnableLoadMoreSpring,
                                        itemLayout: () => {
                                            this.itemRefreshLayout(this);
                                        },
                                        parentEdgeEffect: this._privateListAttr.edgeEffect,
                                        itemHeaderLayout: this.itemHeaderLayout,
                                        itemFooterLayout: this.itemFooterLayout,
                                        headerRefreshLayout: this.headerRefreshLayout,
                                        footerLoadLayout: this.footerLoadLayout,
                                        refreshHeaderAttribute: this.refreshHeaderAttribute,
                                        loadMoreFooterAttribute: this.loadMoreFooterAttribute,
                                        enableRefresh: this.enableRefresh,
                                        enableLoadMore: this.enableLoadMore,
                                        parentNestedScroll: this._privateListAttr.parentNestedScroll,
                                        onRefreshScrollEdge: (z16) => {
                                            if (this.onRefreshScrollEdge != undefined) {
                                                this.onRefreshScrollEdge(z16);
                                            }
                                            this.scroller?.scrollEdge(z16);
                                        },
                                        onRefreshScrollToIndex: (y16) => {
                                            if (this.onRefreshScrollToIndex != undefined) {
                                                this.onRefreshScrollToIndex(y16);
                                            }
                                            if (this._privateListAttr.height == undefined) {
                                                this._privateContentScroller.scrollTo({ xOffset: 0, yOffset: this._privateItemHeight * y16 });
                                            }
                                            this.scroller?.scrollToIndex(y16);
                                        },
                                        scrollSpringHeight: this._privateListAttr.scrollSpringHeight,
                                        emptyLayout: this.emptyLayout,
                                        errorLayout: this.errorLayout,
                                        loadingLayout: this.loadingLayout,
                                        showEmptyLayout: this.showEmptyLayout,
                                        showErrorLayout: this.showErrorLayout,
                                        showLoadingLayout: this.showLoadingLayout,
                                        onScroll: this.onScroll,
                                        _privateRefreshLayoutStatus: this._privateRefreshLayoutStatus,
                                        refreshPosition: this.refreshPosition,
                                        useMarkLocation: this._privateIsItemGroup ? true : false,
                                        childScroller: this.scroller,
                                        isScrollSpring: this.isScrollSpring,
                                        maxRefreshSpringDistance: this.maxRefreshSpringDistance,
                                        maxLoadSpringDistance: this.maxLoadSpringDistance,
                                        isRefreshSticky: this.isRefreshSticky,
                                        refreshStickyPosition: this.refreshStickyPosition,
                                        useMarkStickyPosition: this.refreshStickyPosition,
                                        onScrollTouch: this.onScrollTouch,
                                        onScrollStart: this.onScrollStart,
                                        onScrollStop: this.onScrollStop,
                                        onReachStart: this.onReachStart,
                                        onReachEnd: this.onReachEnd,
                                        onScrollTouchEvent: this.onScrollTouchEvent,
                                        onParentAreaChange: this.onRefreshAreaChange,
                                        onScrollDirection: this.onScrollDirection,
                                        onHeadAreaChange: this.onHeadAreaChange,
                                        onStickyNestedScroll: (x16) => {
                                            this.listNestedScroll = x16;
                                        },
                                        onContentScroll: this._privateRefreshAttr.onContentScroll,
                                        onContentDidScroll: this._privateRefreshAttr.onContentDidScroll,
                                        onContentWillScroll: this._privateRefreshAttr.onContentWillScroll,
                                        onContentScrollEdge: this._privateRefreshAttr.onContentScrollEdge,
                                        onContentScrollStart: this._privateRefreshAttr.onContentScrollStart,
                                        onContentScrollTouchEvent: this._privateRefreshAttr.onContentScrollTouchEvent,
                                        onContentScrollStop: this._privateRefreshAttr.onContentScrollStop,
                                        onContentReachStart: this._privateRefreshAttr.onContentReachStart,
                                        onContentReachEnd: this._privateRefreshAttr.onContentReachEnd,
                                        scrollBarState: this._privateListAttr.scrollBar,
                                        groupNoSticky: this.groupNoSticky,
                                        onScrollDistance: this.onScrollDistance,
                                        slideDisplayLoadData: this.slideDisplayLoadData,
                                        isNeedLoadRebound: this.isNeedLoadRebound,
                                        isPullUpProhibitTouch: this.isPullUpProhibitTouch,
                                        isPullDownProhibitTouch: this.isPullDownProhibitTouch,
                                        isListItemGroup: this._privateIsItemGroup,
                                        isChildViewHeightUndefined: this._privateListAttr.height == undefined
                                    };
                                };
                                v16.paramsGenerator_ = w16;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(t16, {
                                    isAdaptiveHeight: this.isAdaptiveHeight,
                                    refreshHeight: this.refreshHeight,
                                    isEnableRefreshSpring: this.isEnableRefreshSpring,
                                    isEnableLoadMoreSpring: this.isEnableLoadMoreSpring,
                                    enableRefresh: this.enableRefresh,
                                    enableLoadMore: this.enableLoadMore,
                                    showEmptyLayout: this.showEmptyLayout,
                                    showErrorLayout: this.showErrorLayout,
                                    showLoadingLayout: this.showLoadingLayout,
                                    refreshPosition: this.refreshPosition,
                                    isScrollSpring: this.isScrollSpring,
                                    maxRefreshSpringDistance: this.maxRefreshSpringDistance,
                                    maxLoadSpringDistance: this.maxLoadSpringDistance,
                                    isRefreshSticky: this.isRefreshSticky,
                                    refreshStickyPosition: this.refreshStickyPosition,
                                    useMarkStickyPosition: this.refreshStickyPosition,
                                    groupNoSticky: this.groupNoSticky
                                });
                            }
                        }, { name: "RefreshLayout" });
                    }
                });
            }
        }, If);
        If.pop();
    }
    getListItem(u15, v15, w15, x15, y15 = null) {
        {
            const z15 = (p16, q16) => {
                ViewStackProcessor.StartGetAccessRecordingFor(p16);
                ListItem.create(b16, true);
                if (!q16) {
                    ListItem.pop();
                }
                ViewStackProcessor.StopGetAccessRecording();
            };
            const a16 = (e16, f16) => {
                ListItem.create(b16, true);
                ListItem.onAreaChange((n16, o16) => {
                    if (w15 == 0) {
                        this._privateItemHeight = Number(o16.height);
                    }
                    if (this._privateIsPosition) {
                        this._privateContentScroller.scrollTo({ xOffset: 0, yOffset: Number(o16.height) * this.initialIndex });
                        this._privateIsPosition = false;
                    }
                });
                ListItem.onVisibleAreaChange([0.0, 1.0], (l16, m16) => {
                    if (w15 == 0 && l16 && this.isFirstLoadData) {
                        this.refreshPosition = RefreshPositionEnum.TOP;
                        this.isFirstLoadData = false;
                    }
                    if (this._privateListItemAttr.onVisibleAreaChange != undefined) {
                        this._privateListItemAttr.onVisibleAreaChange(w15, l16, m16);
                    }
                });
                ListItem.width(u15._privateListItemAttr.width);
                ListItem.height(u15._privateListItemAttr.height);
                ListItem.onClick(u15._privateListItemAttr.onClick);
                ListItem.backgroundColor(u15._privateListItemAttr.backgroundColor);
                ListItem.swipeAction({
                    start: {
                        builder: () => {
                            if (this.swipeLeftMenuLayout != undefined) {
                                this.swipeLeftMenuLayout(w15);
                            }
                            if (this.groupSwipeLeftMenuLayout != undefined && x15 != undefined) {
                                this.groupSwipeLeftMenuLayout(x15, w15);
                            }
                        },
                        actionAreaDistance: u15.swipeLeftAreaDistance,
                        onStateChange: (k16) => {
                            if (u15.onSwipeRightStateChange != undefined) {
                                u15.onSwipeRightStateChange(k16, w15);
                            }
                        }
                    },
                    end: {
                        builder: () => {
                            if (this.swipeRightMenuLayout != undefined) {
                                this.swipeRightMenuLayout(w15);
                            }
                            if (this.groupSwipeRightMenuLayout != undefined && x15 != undefined) {
                                this.groupSwipeRightMenuLayout(x15, w15);
                            }
                        },
                        actionAreaDistance: u15.swipeRightAreaDistance,
                        onStateChange: (j16) => {
                            if (u15.onSwipeRightStateChange != undefined) {
                                u15.onSwipeRightStateChange(j16, w15);
                            }
                        },
                        onAction: u15.isSwipeDelete ? () => {
                            Context.animateTo({ duration: 300 }, () => {
                                let h16 = this.items;
                                if (this.isLazyData && this.lazyDataSource != undefined) {
                                    h16 = this.lazyDataSource.getDataAll();
                                }
                                let i16 = h16.indexOf(v15);
                                if (this.isLazyData && this.lazyDataSource != undefined) {
                                    this.lazyDataSource.deleteData(i16);
                                    if (this.isDeleteReloadIndex) {
                                        setTimeout(() => {
                                            this.lazyDataSource.reloadData();
                                        }, 300);
                                    }
                                }
                                else {
                                    this.items.splice(i16, 1);
                                }
                            });
                        } : undefined
                    },
                    onOffsetChange: (g16) => {
                        if (this.onSwipeOffsetChange != undefined) {
                            this.onSwipeOffsetChange(g16, w15);
                        }
                    }
                });
            };
            const b16 = (c16, d16) => {
                z15(c16, d16);
                this.getListSlideItem.bind(this)(u15, v15, w15, x15);
                ListItem.pop();
            };
            this.observeComponentCreation2(a16, ListItem);
            ListItem.pop();
        }
    }
    get _privateSlideRightOffset() {
        return this.___privateSlideRightOffset.get();
    }
    set _privateSlideRightOffset(t15) {
        this.___privateSlideRightOffset.set(t15);
    }
    get _privateSlideEndPosition() {
        return this.___privateSlideEndPosition.get();
    }
    set _privateSlideEndPosition(s15) {
        this.___privateSlideEndPosition.set(s15);
    }
    get actionStartX() {
        return this.__actionStartX.get();
    }
    set actionStartX(r15) {
        this.__actionStartX.set(r15);
    }
    getListSlideItem(k15, l15, m15, n15, o15 = null) {
        this.observeComponentCreation2((p15, q15) => {
            If.create();
            if ((this.itemLayout != undefined || this.itemGroupIndexLayout != undefined) &&
                this.slideRightMenuLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    k15.getListSlideMenuView.bind(this)(k15, l15, m15, n15);
                });
            }
            else if (this.itemLayout != undefined) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.itemLayout.bind(this)(l15, m15);
                });
            }
            else if (this.itemGroupIndexLayout != undefined && k15.isNeedGroupIndex && n15 != undefined) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.itemGroupIndexLayout.bind(this)(l15, m15, n15);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                });
            }
        }, If);
        If.pop();
    }
    getListSlideMenuView(r14, s14, t14, u14, v14 = null) {
        this.observeComponentCreation2((c15, d15) => {
            Row.create();
            Context.animation({ duration: 200 });
            Row.offset({ x: r14._privateSlideRightOffset[t14] });
            Context.animation(null);
            Gesture.create(GesturePriority.Low);
            PanGesture.create(this._slidPanOption);
            PanGesture.onActionStart((j15) => {
                if (j15) {
                    r14.actionStartX = j15.offsetX;
                }
                r14._privateSlideRightOffset[this._privateSlideEndPosition] = 0;
            });
            PanGesture.onActionUpdate((h15) => {
                if (h15) {
                    let i15 = h15.offsetX - r14.actionStartX;
                    if (i15 < -this._privateSlideMenuAttr.rightMenuWidth) {
                        i15 = -this._privateSlideMenuAttr.rightMenuWidth;
                    }
                    if (i15 >= 0) {
                        i15 = 0;
                    }
                    r14._privateSlideRightOffset[t14] = i15;
                }
            });
            PanGesture.onActionEnd((e15) => {
                let f15 = e15.offsetX;
                let g15 = r14.actionStartX - f15;
                if (g15 > (this._privateSlideMenuAttr.rightMenuWidth) / 2) {
                    r14._privateSlideRightOffset[t14] = -this._privateSlideMenuAttr.rightMenuWidth;
                }
                else {
                    r14._privateSlideRightOffset[t14] = 0;
                }
                this._privateSlideEndPosition = t14;
            });
            PanGesture.pop();
            Gesture.pop();
        }, Row);
        this.observeComponentCreation2((a15, b15) => {
            If.create();
            if (this.itemLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.itemLayout.bind(this)(s14, t14);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((y14, z14) => {
            If.create();
            if (this.itemGroupIndexLayout != undefined && u14 != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.itemGroupIndexLayout.bind(this)(s14, t14, u14);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((w14, x14) => {
            If.create();
            if (this.slideRightMenuLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.slideRightMenuLayout.bind(this)(t14);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
