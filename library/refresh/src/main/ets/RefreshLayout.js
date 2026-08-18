if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
import { LoadMoreFooterAttr } from './attribute/LoadMoreFooterAttr';
import { RefreshHeaderAttr } from './attribute/RefreshHeaderAttr';
import { RefreshConfig } from './config/RefreshConfig';
import { LoadMoreLayoutStatus } from './constants/LoadMoreLayoutStatus';
import { RefreshHeaderType } from './constants/RefreshHeaderType';
import { RefreshLayoutStatus } from './constants/RefreshLayoutStatus';
import { RefreshPositionEnum } from './constants/RefreshPositionEnum';
import { RefreshController } from './controller/RefreshController';
import { RefreshDefaultFooter } from './view/RefreshDefaultFooter';
import { RefreshDefaultHeader } from './view/RefreshDefaultHeader';
import { RefreshHeaderPoints } from './view/RefreshHeaderPoints';
import window from "@ohos.window";
import { RefreshScrollModifier } from './attribute/RefreshScrollModifier';
import { ContentScrollModifier } from './attribute/ContentScrollModifier';
export class RefreshLayout extends ViewPU {
    constructor(a27, b27, c27, d27 = -1, e27 = undefined, f27) {
        super(a27, c27, d27, f27);
        if (typeof e27 === "function") {
            this.paramsGenerator_ = e27;
        }
        this.__layoutWidth = new SynchedPropertyObjectOneWayPU(b27.layoutWidth, this, "layoutWidth");
        this.__layoutHeight = new SynchedPropertyObjectOneWayPU(b27.layoutHeight, this, "layoutHeight");
        this.itemLayout = undefined;
        this.headerRefreshLayout = undefined;
        this.footerLoadLayout = undefined;
        this.itemHeaderLayout = undefined;
        this.itemFooterLayout = undefined;
        this.onRefresh = undefined;
        this.onLoadMore = undefined;
        this.__controller = new ObservedPropertyObjectPU(new RefreshController(), this, "controller");
        this.___privateRefreshLayoutStatus = new ObservedPropertySimplePU(RefreshLayoutStatus.Pulling, this, "_privateRefreshLayoutStatus");
        this.___privateLoadMoreLayoutStatus = new ObservedPropertySimplePU(LoadMoreLayoutStatus.Pulling, this, "_privateLoadMoreLayoutStatus");
        this.___privateRotateAngle = new ObservedPropertySimplePU(0, this, "_privateRotateAngle");
        this._privateTouchDownY = 0;
        this.___privateHeaderMarginTop = new ObservedPropertySimplePU(0, this, "_privateHeaderMarginTop");
        this.___privateHeaderMarginBottom = new ObservedPropertySimplePU(0, this, "_privateHeaderMarginBottom");
        this.___privateHeaderMarginDuration = new ObservedPropertySimplePU(0, this, "_privateHeaderMarginDuration");
        this._privateAnimationDuration = 300;
        this.__enableRefresh = new SynchedPropertySimpleOneWayPU(b27.enableRefresh, this, "enableRefresh");
        this.__enableLoadMore = new SynchedPropertySimpleOneWayPU(b27.enableLoadMore, this, "enableLoadMore");
        this.__isEnableRefreshSpring = new SynchedPropertySimpleOneWayPU(b27.isEnableRefreshSpring, this, "isEnableRefreshSpring");
        this.__isEnableLoadMoreSpring = new SynchedPropertySimpleOneWayPU(b27.isEnableLoadMoreSpring, this, "isEnableLoadMoreSpring");
        this.scroller = new Scroller();
        this.contentScroller = new Scroller();
        this.onContentScroller = undefined;
        this._refreshHeaderAttr = new RefreshHeaderAttr();
        this.refreshHeaderAttribute = undefined;
        this._loadMoreFooterAttr = new LoadMoreFooterAttr();
        this.loadMoreFooterAttribute = undefined;
        this.__isScrollSpring = new SynchedPropertySimpleOneWayPU(b27.isScrollSpring, this, "isScrollSpring");
        this.__maxRefreshSpringDistance = new SynchedPropertySimpleOneWayPU(b27.maxRefreshSpringDistance, this, "maxRefreshSpringDistance");
        this.__maxLoadSpringDistance = new SynchedPropertySimpleOneWayPU(b27.maxLoadSpringDistance, this, "maxLoadSpringDistance");
        this.scrollSpringHeight = undefined;
        this._privatePrivateIsRefresh = true;
        this._privateEndRefreshTimeout = -1;
        this._privateTouchRefreshHeight = 0;
        this.__parentEnable = new ObservedPropertySimplePU(true, this, "parentEnable");
        this.emptyLayout = undefined;
        this.errorLayout = undefined;
        this.loadingLayout = undefined;
        this.__showEmptyLayout = new SynchedPropertySimpleOneWayPU(b27.showEmptyLayout, this, "showEmptyLayout");
        this.__showErrorLayout = new SynchedPropertySimpleOneWayPU(b27.showErrorLayout, this, "showErrorLayout");
        this.__showLoadingLayout = new SynchedPropertySimpleOneWayPU(b27.showLoadingLayout, this, "showLoadingLayout");
        this.onScroll = undefined;
        this.onWillScroll = undefined;
        this.onDidScroll = undefined;
        this.onScrollEdge = undefined;
        this.onScrollStart = undefined;
        this.onScrollStop = undefined;
        this.onScrollTouchEvent = undefined;
        this.onReachStart = undefined;
        this.onReachEnd = undefined;
        this.onParentAreaChange = undefined;
        this.onRefreshScrollEdge = undefined;
        this.onRefreshScrollToIndex = undefined;
        this.onScrollDirection = undefined;
        this.onGlobalPosition = undefined;
        this.onScrollTouch = undefined;
        this.onHeadAreaChange = undefined;
        this.childScroller = undefined;
        this.useMarkLocation = false;
        this.__refreshPosition = new SynchedPropertySimpleOneWayPU(b27.refreshPosition, this, "refreshPosition");
        this.__parentNestedScroll = new ObservedPropertyObjectPU({
            scrollForward: NestedScrollMode.PARENT_FIRST,
            scrollBackward: NestedScrollMode.PARENT_FIRST
        }, this, "parentNestedScroll");
        this.__isRefreshSticky = new SynchedPropertySimpleOneWayPU(b27.isRefreshSticky, this, "isRefreshSticky");
        this.__isRefreshTopSticky = new SynchedPropertySimpleOneWayPU(b27.isRefreshTopSticky, this, "isRefreshTopSticky");
        this.__isRefreshTopTitleSticky = new SynchedPropertySimpleOneWayPU(b27.isRefreshTopTitleSticky, this, "isRefreshTopTitleSticky");
        this.__refreshStickyPosition = new SynchedPropertySimpleOneWayPU(b27.refreshStickyPosition, this, "refreshStickyPosition");
        this.__useMarkStickyPosition = new SynchedPropertySimpleOneWayPU(b27.useMarkStickyPosition, this, "useMarkStickyPosition");
        this.enableScrollInteraction = undefined;
        this.onStickyNestedScroll = undefined;
        this.onNestedScroll = undefined;
        this.onContentScroll = undefined;
        this.onContentWillScroll = undefined;
        this.onContentDidScroll = undefined;
        this.onContentScrollEdge = undefined;
        this.onContentScrollStart = undefined;
        this.onContentScrollStop = undefined;
        this.onContentScrollTouchEvent = undefined;
        this.onContentReachStart = undefined;
        this.onContentReachEnd = undefined;
        this.___privateGlobalPositionMargin = new ObservedPropertySimplePU(0, this, "_privateGlobalPositionMargin");
        this.___privateNavigationBarHeight = new ObservedPropertySimplePU(0, this, "_privateNavigationBarHeight");
        this.parentEdgeEffect = EdgeEffect.Spring;
        this.scrollBarState = BarState.Off;
        this.__groupNoSticky = new SynchedPropertySimpleOneWayPU(b27.groupNoSticky, this, "groupNoSticky");
        this.onScrollDistance = undefined;
        this.___privateIsNothingFixedBottom = new ObservedPropertySimplePU(false, this, "_privateIsNothingFixedBottom");
        this.slideDisplayLoadData = false;
        this.isNeedLoadRebound = true;
        this.isPullUpProhibitTouch = true;
        this.isPullDownProhibitTouch = true;
        this.upFirstScrollOffset = -1;
        this.isBottomScroll = false;
        this.__isAdaptiveHeight = new SynchedPropertySimpleOneWayPU(b27.isAdaptiveHeight, this, "isAdaptiveHeight");
        this.__refreshScrollModifier = new ObservedPropertyObjectPU(new RefreshScrollModifier(), this, "refreshScrollModifier");
        this.__contentScrollModifier = new ObservedPropertyObjectPU(new ContentScrollModifier(), this, "contentScrollModifier");
        this.__refreshHeight = new SynchedPropertyObjectOneWayPU(b27.refreshHeight, this, "refreshHeight");
        this.isChildViewHeightUndefined = true;
        this.__isWebTop = new SynchedPropertySimpleOneWayPU(b27.isWebTop, this, "isWebTop");
        this.__webScrollYOffset = new ObservedPropertySimplePU(0, this, "webScrollYOffset");
        this.___privateEnableLayoutMarginTop = new ObservedPropertySimplePU(0, this, "_privateEnableLayoutMarginTop");
        this.___privateEnableLayoutMarginBottom = new ObservedPropertySimplePU(0, this, "_privateEnableLayoutMarginBottom");
        this.___privateEnableLayoutDuration = new ObservedPropertySimplePU(0, this, "_privateEnableLayoutDuration");
        this.isListItemGroup = undefined;
        this.autoRefresh0Id = -1;
        this.autoRefresh1Id = -1;
        this.setInitiallyProvidedValue(b27);
        this.declareWatch("controller", this.listenerController);
        this.declareWatch("_privateRefreshLayoutStatus", this.listenerRefreshLayoutStatus);
        this.declareWatch("_privateLoadMoreLayoutStatus", this.listenerLoadMoreLayoutStatus);
        this.declareWatch("enableRefresh", this.listenerEnableRefresh);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(z26) {
        if (z26.layoutWidth === undefined) {
            this.__layoutWidth.set("100%");
        }
        if (z26.layoutHeight === undefined) {
            this.__layoutHeight.set("100%");
        }
        if (z26.itemLayout !== undefined) {
            this.itemLayout = z26.itemLayout;
        }
        if (z26.headerRefreshLayout !== undefined) {
            this.headerRefreshLayout = z26.headerRefreshLayout;
        }
        if (z26.footerLoadLayout !== undefined) {
            this.footerLoadLayout = z26.footerLoadLayout;
        }
        if (z26.itemHeaderLayout !== undefined) {
            this.itemHeaderLayout = z26.itemHeaderLayout;
        }
        if (z26.itemFooterLayout !== undefined) {
            this.itemFooterLayout = z26.itemFooterLayout;
        }
        if (z26.onRefresh !== undefined) {
            this.onRefresh = z26.onRefresh;
        }
        if (z26.onLoadMore !== undefined) {
            this.onLoadMore = z26.onLoadMore;
        }
        if (z26.controller !== undefined) {
            this.controller = z26.controller;
        }
        if (z26._privateRefreshLayoutStatus !== undefined) {
            this._privateRefreshLayoutStatus = z26._privateRefreshLayoutStatus;
        }
        if (z26._privateLoadMoreLayoutStatus !== undefined) {
            this._privateLoadMoreLayoutStatus = z26._privateLoadMoreLayoutStatus;
        }
        if (z26._privateRotateAngle !== undefined) {
            this._privateRotateAngle = z26._privateRotateAngle;
        }
        if (z26._privateTouchDownY !== undefined) {
            this._privateTouchDownY = z26._privateTouchDownY;
        }
        if (z26._privateHeaderMarginTop !== undefined) {
            this._privateHeaderMarginTop = z26._privateHeaderMarginTop;
        }
        if (z26._privateHeaderMarginBottom !== undefined) {
            this._privateHeaderMarginBottom = z26._privateHeaderMarginBottom;
        }
        if (z26._privateHeaderMarginDuration !== undefined) {
            this._privateHeaderMarginDuration = z26._privateHeaderMarginDuration;
        }
        if (z26._privateAnimationDuration !== undefined) {
            this._privateAnimationDuration = z26._privateAnimationDuration;
        }
        if (z26.enableRefresh === undefined) {
            this.__enableRefresh.set(true);
        }
        if (z26.enableLoadMore === undefined) {
            this.__enableLoadMore.set(true);
        }
        if (z26.isEnableRefreshSpring === undefined) {
            this.__isEnableRefreshSpring.set(false);
        }
        if (z26.isEnableLoadMoreSpring === undefined) {
            this.__isEnableLoadMoreSpring.set(false);
        }
        if (z26.scroller !== undefined) {
            this.scroller = z26.scroller;
        }
        if (z26.contentScroller !== undefined) {
            this.contentScroller = z26.contentScroller;
        }
        if (z26.onContentScroller !== undefined) {
            this.onContentScroller = z26.onContentScroller;
        }
        if (z26._refreshHeaderAttr !== undefined) {
            this._refreshHeaderAttr = z26._refreshHeaderAttr;
        }
        if (z26.refreshHeaderAttribute !== undefined) {
            this.refreshHeaderAttribute = z26.refreshHeaderAttribute;
        }
        if (z26._loadMoreFooterAttr !== undefined) {
            this._loadMoreFooterAttr = z26._loadMoreFooterAttr;
        }
        if (z26.loadMoreFooterAttribute !== undefined) {
            this.loadMoreFooterAttribute = z26.loadMoreFooterAttribute;
        }
        if (z26.isScrollSpring === undefined) {
            this.__isScrollSpring.set(true);
        }
        if (z26.maxRefreshSpringDistance === undefined) {
            this.__maxRefreshSpringDistance.set(-1);
        }
        if (z26.maxLoadSpringDistance === undefined) {
            this.__maxLoadSpringDistance.set(-1);
        }
        if (z26.scrollSpringHeight !== undefined) {
            this.scrollSpringHeight = z26.scrollSpringHeight;
        }
        if (z26._privatePrivateIsRefresh !== undefined) {
            this._privatePrivateIsRefresh = z26._privatePrivateIsRefresh;
        }
        if (z26._privateEndRefreshTimeout !== undefined) {
            this._privateEndRefreshTimeout = z26._privateEndRefreshTimeout;
        }
        if (z26._privateTouchRefreshHeight !== undefined) {
            this._privateTouchRefreshHeight = z26._privateTouchRefreshHeight;
        }
        if (z26.parentEnable !== undefined) {
            this.parentEnable = z26.parentEnable;
        }
        if (z26.emptyLayout !== undefined) {
            this.emptyLayout = z26.emptyLayout;
        }
        if (z26.errorLayout !== undefined) {
            this.errorLayout = z26.errorLayout;
        }
        if (z26.loadingLayout !== undefined) {
            this.loadingLayout = z26.loadingLayout;
        }
        if (z26.showEmptyLayout === undefined) {
            this.__showEmptyLayout.set(false);
        }
        if (z26.showErrorLayout === undefined) {
            this.__showErrorLayout.set(false);
        }
        if (z26.showLoadingLayout === undefined) {
            this.__showLoadingLayout.set(false);
        }
        if (z26.onScroll !== undefined) {
            this.onScroll = z26.onScroll;
        }
        if (z26.onWillScroll !== undefined) {
            this.onWillScroll = z26.onWillScroll;
        }
        if (z26.onDidScroll !== undefined) {
            this.onDidScroll = z26.onDidScroll;
        }
        if (z26.onScrollEdge !== undefined) {
            this.onScrollEdge = z26.onScrollEdge;
        }
        if (z26.onScrollStart !== undefined) {
            this.onScrollStart = z26.onScrollStart;
        }
        if (z26.onScrollStop !== undefined) {
            this.onScrollStop = z26.onScrollStop;
        }
        if (z26.onScrollTouchEvent !== undefined) {
            this.onScrollTouchEvent = z26.onScrollTouchEvent;
        }
        if (z26.onReachStart !== undefined) {
            this.onReachStart = z26.onReachStart;
        }
        if (z26.onReachEnd !== undefined) {
            this.onReachEnd = z26.onReachEnd;
        }
        if (z26.onParentAreaChange !== undefined) {
            this.onParentAreaChange = z26.onParentAreaChange;
        }
        if (z26.onRefreshScrollEdge !== undefined) {
            this.onRefreshScrollEdge = z26.onRefreshScrollEdge;
        }
        if (z26.onRefreshScrollToIndex !== undefined) {
            this.onRefreshScrollToIndex = z26.onRefreshScrollToIndex;
        }
        if (z26.onScrollDirection !== undefined) {
            this.onScrollDirection = z26.onScrollDirection;
        }
        if (z26.onGlobalPosition !== undefined) {
            this.onGlobalPosition = z26.onGlobalPosition;
        }
        if (z26.onScrollTouch !== undefined) {
            this.onScrollTouch = z26.onScrollTouch;
        }
        if (z26.onHeadAreaChange !== undefined) {
            this.onHeadAreaChange = z26.onHeadAreaChange;
        }
        if (z26.childScroller !== undefined) {
            this.childScroller = z26.childScroller;
        }
        if (z26.useMarkLocation !== undefined) {
            this.useMarkLocation = z26.useMarkLocation;
        }
        if (z26.refreshPosition === undefined) {
            this.__refreshPosition.set(RefreshPositionEnum.TOP);
        }
        if (z26.parentNestedScroll !== undefined) {
            this.parentNestedScroll = z26.parentNestedScroll;
        }
        if (z26.isRefreshSticky === undefined) {
            this.__isRefreshSticky.set(false);
        }
        if (z26.isRefreshTopSticky === undefined) {
            this.__isRefreshTopSticky.set(false);
        }
        if (z26.isRefreshTopTitleSticky === undefined) {
            this.__isRefreshTopTitleSticky.set(false);
        }
        if (z26.refreshStickyPosition === undefined) {
            this.__refreshStickyPosition.set(RefreshPositionEnum.TOP);
        }
        if (z26.useMarkStickyPosition === undefined) {
            this.__useMarkStickyPosition.set(undefined);
        }
        if (z26.enableScrollInteraction !== undefined) {
            this.enableScrollInteraction = z26.enableScrollInteraction;
        }
        if (z26.onStickyNestedScroll !== undefined) {
            this.onStickyNestedScroll = z26.onStickyNestedScroll;
        }
        if (z26.onNestedScroll !== undefined) {
            this.onNestedScroll = z26.onNestedScroll;
        }
        if (z26.onContentScroll !== undefined) {
            this.onContentScroll = z26.onContentScroll;
        }
        if (z26.onContentWillScroll !== undefined) {
            this.onContentWillScroll = z26.onContentWillScroll;
        }
        if (z26.onContentDidScroll !== undefined) {
            this.onContentDidScroll = z26.onContentDidScroll;
        }
        if (z26.onContentScrollEdge !== undefined) {
            this.onContentScrollEdge = z26.onContentScrollEdge;
        }
        if (z26.onContentScrollStart !== undefined) {
            this.onContentScrollStart = z26.onContentScrollStart;
        }
        if (z26.onContentScrollStop !== undefined) {
            this.onContentScrollStop = z26.onContentScrollStop;
        }
        if (z26.onContentScrollTouchEvent !== undefined) {
            this.onContentScrollTouchEvent = z26.onContentScrollTouchEvent;
        }
        if (z26.onContentReachStart !== undefined) {
            this.onContentReachStart = z26.onContentReachStart;
        }
        if (z26.onContentReachEnd !== undefined) {
            this.onContentReachEnd = z26.onContentReachEnd;
        }
        if (z26._privateGlobalPositionMargin !== undefined) {
            this._privateGlobalPositionMargin = z26._privateGlobalPositionMargin;
        }
        if (z26._privateNavigationBarHeight !== undefined) {
            this._privateNavigationBarHeight = z26._privateNavigationBarHeight;
        }
        if (z26.parentEdgeEffect !== undefined) {
            this.parentEdgeEffect = z26.parentEdgeEffect;
        }
        if (z26.scrollBarState !== undefined) {
            this.scrollBarState = z26.scrollBarState;
        }
        if (z26.groupNoSticky === undefined) {
            this.__groupNoSticky.set(false);
        }
        if (z26.onScrollDistance !== undefined) {
            this.onScrollDistance = z26.onScrollDistance;
        }
        if (z26._privateIsNothingFixedBottom !== undefined) {
            this._privateIsNothingFixedBottom = z26._privateIsNothingFixedBottom;
        }
        if (z26.slideDisplayLoadData !== undefined) {
            this.slideDisplayLoadData = z26.slideDisplayLoadData;
        }
        if (z26.isNeedLoadRebound !== undefined) {
            this.isNeedLoadRebound = z26.isNeedLoadRebound;
        }
        if (z26.isPullUpProhibitTouch !== undefined) {
            this.isPullUpProhibitTouch = z26.isPullUpProhibitTouch;
        }
        if (z26.isPullDownProhibitTouch !== undefined) {
            this.isPullDownProhibitTouch = z26.isPullDownProhibitTouch;
        }
        if (z26.upFirstScrollOffset !== undefined) {
            this.upFirstScrollOffset = z26.upFirstScrollOffset;
        }
        if (z26.isBottomScroll !== undefined) {
            this.isBottomScroll = z26.isBottomScroll;
        }
        if (z26.isAdaptiveHeight === undefined) {
            this.__isAdaptiveHeight.set(false);
        }
        if (z26.refreshScrollModifier !== undefined) {
            this.refreshScrollModifier = z26.refreshScrollModifier;
        }
        if (z26.contentScrollModifier !== undefined) {
            this.contentScrollModifier = z26.contentScrollModifier;
        }
        if (z26.refreshHeight === undefined) {
            this.__refreshHeight.set(-1);
        }
        if (z26.isChildViewHeightUndefined !== undefined) {
            this.isChildViewHeightUndefined = z26.isChildViewHeightUndefined;
        }
        if (z26.webScrollYOffset !== undefined) {
            this.webScrollYOffset = z26.webScrollYOffset;
        }
        if (z26._privateEnableLayoutMarginTop !== undefined) {
            this._privateEnableLayoutMarginTop = z26._privateEnableLayoutMarginTop;
        }
        if (z26._privateEnableLayoutMarginBottom !== undefined) {
            this._privateEnableLayoutMarginBottom = z26._privateEnableLayoutMarginBottom;
        }
        if (z26._privateEnableLayoutDuration !== undefined) {
            this._privateEnableLayoutDuration = z26._privateEnableLayoutDuration;
        }
        if (z26.isListItemGroup !== undefined) {
            this.isListItemGroup = z26.isListItemGroup;
        }
        if (z26.autoRefresh0Id !== undefined) {
            this.autoRefresh0Id = z26.autoRefresh0Id;
        }
        if (z26.autoRefresh1Id !== undefined) {
            this.autoRefresh1Id = z26.autoRefresh1Id;
        }
    }
    updateStateVars(y26) {
        this.__layoutWidth.reset(y26.layoutWidth);
        this.__layoutHeight.reset(y26.layoutHeight);
        this.__enableRefresh.reset(y26.enableRefresh);
        this.__enableLoadMore.reset(y26.enableLoadMore);
        this.__isEnableRefreshSpring.reset(y26.isEnableRefreshSpring);
        this.__isEnableLoadMoreSpring.reset(y26.isEnableLoadMoreSpring);
        this.__isScrollSpring.reset(y26.isScrollSpring);
        this.__maxRefreshSpringDistance.reset(y26.maxRefreshSpringDistance);
        this.__maxLoadSpringDistance.reset(y26.maxLoadSpringDistance);
        this.__showEmptyLayout.reset(y26.showEmptyLayout);
        this.__showErrorLayout.reset(y26.showErrorLayout);
        this.__showLoadingLayout.reset(y26.showLoadingLayout);
        this.__refreshPosition.reset(y26.refreshPosition);
        this.__isRefreshSticky.reset(y26.isRefreshSticky);
        this.__isRefreshTopSticky.reset(y26.isRefreshTopSticky);
        this.__isRefreshTopTitleSticky.reset(y26.isRefreshTopTitleSticky);
        this.__refreshStickyPosition.reset(y26.refreshStickyPosition);
        this.__useMarkStickyPosition.reset(y26.useMarkStickyPosition);
        this.__groupNoSticky.reset(y26.groupNoSticky);
        this.__isAdaptiveHeight.reset(y26.isAdaptiveHeight);
        this.__refreshHeight.reset(y26.refreshHeight);
        this.__isWebTop.reset(y26.isWebTop);
    }
    purgeVariableDependenciesOnElmtId(x26) {
        this.__layoutWidth.purgeDependencyOnElmtId(x26);
        this.__layoutHeight.purgeDependencyOnElmtId(x26);
        this.__controller.purgeDependencyOnElmtId(x26);
        this.___privateRefreshLayoutStatus.purgeDependencyOnElmtId(x26);
        this.___privateLoadMoreLayoutStatus.purgeDependencyOnElmtId(x26);
        this.___privateRotateAngle.purgeDependencyOnElmtId(x26);
        this.___privateHeaderMarginTop.purgeDependencyOnElmtId(x26);
        this.___privateHeaderMarginBottom.purgeDependencyOnElmtId(x26);
        this.___privateHeaderMarginDuration.purgeDependencyOnElmtId(x26);
        this.__enableRefresh.purgeDependencyOnElmtId(x26);
        this.__enableLoadMore.purgeDependencyOnElmtId(x26);
        this.__isEnableRefreshSpring.purgeDependencyOnElmtId(x26);
        this.__isEnableLoadMoreSpring.purgeDependencyOnElmtId(x26);
        this.__isScrollSpring.purgeDependencyOnElmtId(x26);
        this.__maxRefreshSpringDistance.purgeDependencyOnElmtId(x26);
        this.__maxLoadSpringDistance.purgeDependencyOnElmtId(x26);
        this.__parentEnable.purgeDependencyOnElmtId(x26);
        this.__showEmptyLayout.purgeDependencyOnElmtId(x26);
        this.__showErrorLayout.purgeDependencyOnElmtId(x26);
        this.__showLoadingLayout.purgeDependencyOnElmtId(x26);
        this.__refreshPosition.purgeDependencyOnElmtId(x26);
        this.__parentNestedScroll.purgeDependencyOnElmtId(x26);
        this.__isRefreshSticky.purgeDependencyOnElmtId(x26);
        this.__isRefreshTopSticky.purgeDependencyOnElmtId(x26);
        this.__isRefreshTopTitleSticky.purgeDependencyOnElmtId(x26);
        this.__refreshStickyPosition.purgeDependencyOnElmtId(x26);
        this.__useMarkStickyPosition.purgeDependencyOnElmtId(x26);
        this.___privateGlobalPositionMargin.purgeDependencyOnElmtId(x26);
        this.___privateNavigationBarHeight.purgeDependencyOnElmtId(x26);
        this.__groupNoSticky.purgeDependencyOnElmtId(x26);
        this.___privateIsNothingFixedBottom.purgeDependencyOnElmtId(x26);
        this.__isAdaptiveHeight.purgeDependencyOnElmtId(x26);
        this.__refreshScrollModifier.purgeDependencyOnElmtId(x26);
        this.__contentScrollModifier.purgeDependencyOnElmtId(x26);
        this.__refreshHeight.purgeDependencyOnElmtId(x26);
        this.__isWebTop.purgeDependencyOnElmtId(x26);
        this.__webScrollYOffset.purgeDependencyOnElmtId(x26);
        this.___privateEnableLayoutMarginTop.purgeDependencyOnElmtId(x26);
        this.___privateEnableLayoutMarginBottom.purgeDependencyOnElmtId(x26);
        this.___privateEnableLayoutDuration.purgeDependencyOnElmtId(x26);
    }
    aboutToBeDeleted() {
        this.__layoutWidth.aboutToBeDeleted();
        this.__layoutHeight.aboutToBeDeleted();
        this.__controller.aboutToBeDeleted();
        this.___privateRefreshLayoutStatus.aboutToBeDeleted();
        this.___privateLoadMoreLayoutStatus.aboutToBeDeleted();
        this.___privateRotateAngle.aboutToBeDeleted();
        this.___privateHeaderMarginTop.aboutToBeDeleted();
        this.___privateHeaderMarginBottom.aboutToBeDeleted();
        this.___privateHeaderMarginDuration.aboutToBeDeleted();
        this.__enableRefresh.aboutToBeDeleted();
        this.__enableLoadMore.aboutToBeDeleted();
        this.__isEnableRefreshSpring.aboutToBeDeleted();
        this.__isEnableLoadMoreSpring.aboutToBeDeleted();
        this.__isScrollSpring.aboutToBeDeleted();
        this.__maxRefreshSpringDistance.aboutToBeDeleted();
        this.__maxLoadSpringDistance.aboutToBeDeleted();
        this.__parentEnable.aboutToBeDeleted();
        this.__showEmptyLayout.aboutToBeDeleted();
        this.__showErrorLayout.aboutToBeDeleted();
        this.__showLoadingLayout.aboutToBeDeleted();
        this.__refreshPosition.aboutToBeDeleted();
        this.__parentNestedScroll.aboutToBeDeleted();
        this.__isRefreshSticky.aboutToBeDeleted();
        this.__isRefreshTopSticky.aboutToBeDeleted();
        this.__isRefreshTopTitleSticky.aboutToBeDeleted();
        this.__refreshStickyPosition.aboutToBeDeleted();
        this.__useMarkStickyPosition.aboutToBeDeleted();
        this.___privateGlobalPositionMargin.aboutToBeDeleted();
        this.___privateNavigationBarHeight.aboutToBeDeleted();
        this.__groupNoSticky.aboutToBeDeleted();
        this.___privateIsNothingFixedBottom.aboutToBeDeleted();
        this.__isAdaptiveHeight.aboutToBeDeleted();
        this.__refreshScrollModifier.aboutToBeDeleted();
        this.__contentScrollModifier.aboutToBeDeleted();
        this.__refreshHeight.aboutToBeDeleted();
        this.__isWebTop.aboutToBeDeleted();
        this.__webScrollYOffset.aboutToBeDeleted();
        this.___privateEnableLayoutMarginTop.aboutToBeDeleted();
        this.___privateEnableLayoutMarginBottom.aboutToBeDeleted();
        this.___privateEnableLayoutDuration.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    get layoutWidth() {
        return this.__layoutWidth.get();
    }
    set layoutWidth(w26) {
        this.__layoutWidth.set(w26);
    }
    get layoutHeight() {
        return this.__layoutHeight.get();
    }
    set layoutHeight(v26) {
        this.__layoutHeight.set(v26);
    }
    get controller() {
        return this.__controller.get();
    }
    set controller(u26) {
        this.__controller.set(u26);
    }
    get _privateRefreshLayoutStatus() {
        return this.___privateRefreshLayoutStatus.get();
    }
    set _privateRefreshLayoutStatus(t26) {
        this.___privateRefreshLayoutStatus.set(t26);
    }
    get _privateLoadMoreLayoutStatus() {
        return this.___privateLoadMoreLayoutStatus.get();
    }
    set _privateLoadMoreLayoutStatus(s26) {
        this.___privateLoadMoreLayoutStatus.set(s26);
    }
    get _privateRotateAngle() {
        return this.___privateRotateAngle.get();
    }
    set _privateRotateAngle(r26) {
        this.___privateRotateAngle.set(r26);
    }
    get _privateHeaderMarginTop() {
        return this.___privateHeaderMarginTop.get();
    }
    set _privateHeaderMarginTop(q26) {
        this.___privateHeaderMarginTop.set(q26);
    }
    get _privateHeaderMarginBottom() {
        return this.___privateHeaderMarginBottom.get();
    }
    set _privateHeaderMarginBottom(p26) {
        this.___privateHeaderMarginBottom.set(p26);
    }
    get _privateHeaderMarginDuration() {
        return this.___privateHeaderMarginDuration.get();
    }
    set _privateHeaderMarginDuration(o26) {
        this.___privateHeaderMarginDuration.set(o26);
    }
    get enableRefresh() {
        return this.__enableRefresh.get();
    }
    set enableRefresh(n26) {
        this.__enableRefresh.set(n26);
    }
    get enableLoadMore() {
        return this.__enableLoadMore.get();
    }
    set enableLoadMore(m26) {
        this.__enableLoadMore.set(m26);
    }
    get isEnableRefreshSpring() {
        return this.__isEnableRefreshSpring.get();
    }
    set isEnableRefreshSpring(l26) {
        this.__isEnableRefreshSpring.set(l26);
    }
    get isEnableLoadMoreSpring() {
        return this.__isEnableLoadMoreSpring.get();
    }
    set isEnableLoadMoreSpring(k26) {
        this.__isEnableLoadMoreSpring.set(k26);
    }
    get isScrollSpring() {
        return this.__isScrollSpring.get();
    }
    set isScrollSpring(j26) {
        this.__isScrollSpring.set(j26);
    }
    get maxRefreshSpringDistance() {
        return this.__maxRefreshSpringDistance.get();
    }
    set maxRefreshSpringDistance(i26) {
        this.__maxRefreshSpringDistance.set(i26);
    }
    get maxLoadSpringDistance() {
        return this.__maxLoadSpringDistance.get();
    }
    set maxLoadSpringDistance(h26) {
        this.__maxLoadSpringDistance.set(h26);
    }
    get parentEnable() {
        return this.__parentEnable.get();
    }
    set parentEnable(g26) {
        this.__parentEnable.set(g26);
    }
    get showEmptyLayout() {
        return this.__showEmptyLayout.get();
    }
    set showEmptyLayout(f26) {
        this.__showEmptyLayout.set(f26);
    }
    get showErrorLayout() {
        return this.__showErrorLayout.get();
    }
    set showErrorLayout(e26) {
        this.__showErrorLayout.set(e26);
    }
    get showLoadingLayout() {
        return this.__showLoadingLayout.get();
    }
    set showLoadingLayout(d26) {
        this.__showLoadingLayout.set(d26);
    }
    get refreshPosition() {
        return this.__refreshPosition.get();
    }
    set refreshPosition(c26) {
        this.__refreshPosition.set(c26);
    }
    get parentNestedScroll() {
        return this.__parentNestedScroll.get();
    }
    set parentNestedScroll(b26) {
        this.__parentNestedScroll.set(b26);
    }
    get isRefreshSticky() {
        return this.__isRefreshSticky.get();
    }
    set isRefreshSticky(a26) {
        this.__isRefreshSticky.set(a26);
    }
    get isRefreshTopSticky() {
        return this.__isRefreshTopSticky.get();
    }
    set isRefreshTopSticky(z25) {
        this.__isRefreshTopSticky.set(z25);
    }
    get isRefreshTopTitleSticky() {
        return this.__isRefreshTopTitleSticky.get();
    }
    set isRefreshTopTitleSticky(y25) {
        this.__isRefreshTopTitleSticky.set(y25);
    }
    get refreshStickyPosition() {
        return this.__refreshStickyPosition.get();
    }
    set refreshStickyPosition(x25) {
        this.__refreshStickyPosition.set(x25);
    }
    get useMarkStickyPosition() {
        return this.__useMarkStickyPosition.get();
    }
    set useMarkStickyPosition(w25) {
        this.__useMarkStickyPosition.set(w25);
    }
    get _privateGlobalPositionMargin() {
        return this.___privateGlobalPositionMargin.get();
    }
    set _privateGlobalPositionMargin(v25) {
        this.___privateGlobalPositionMargin.set(v25);
    }
    get _privateNavigationBarHeight() {
        return this.___privateNavigationBarHeight.get();
    }
    set _privateNavigationBarHeight(u25) {
        this.___privateNavigationBarHeight.set(u25);
    }
    get groupNoSticky() {
        return this.__groupNoSticky.get();
    }
    set groupNoSticky(t25) {
        this.__groupNoSticky.set(t25);
    }
    get _privateIsNothingFixedBottom() {
        return this.___privateIsNothingFixedBottom.get();
    }
    set _privateIsNothingFixedBottom(s25) {
        this.___privateIsNothingFixedBottom.set(s25);
    }
    get isAdaptiveHeight() {
        return this.__isAdaptiveHeight.get();
    }
    set isAdaptiveHeight(r25) {
        this.__isAdaptiveHeight.set(r25);
    }
    get refreshScrollModifier() {
        return this.__refreshScrollModifier.get();
    }
    set refreshScrollModifier(q25) {
        this.__refreshScrollModifier.set(q25);
    }
    get contentScrollModifier() {
        return this.__contentScrollModifier.get();
    }
    set contentScrollModifier(p25) {
        this.__contentScrollModifier.set(p25);
    }
    get refreshHeight() {
        return this.__refreshHeight.get();
    }
    set refreshHeight(o25) {
        this.__refreshHeight.set(o25);
    }
    get isWebTop() {
        return this.__isWebTop.get();
    }
    set isWebTop(n25) {
        this.__isWebTop.set(n25);
    }
    get webScrollYOffset() {
        return this.__webScrollYOffset.get();
    }
    set webScrollYOffset(m25) {
        this.__webScrollYOffset.set(m25);
    }
    get _privateEnableLayoutMarginTop() {
        return this.___privateEnableLayoutMarginTop.get();
    }
    set _privateEnableLayoutMarginTop(l25) {
        this.___privateEnableLayoutMarginTop.set(l25);
    }
    get _privateEnableLayoutMarginBottom() {
        return this.___privateEnableLayoutMarginBottom.get();
    }
    set _privateEnableLayoutMarginBottom(k25) {
        this.___privateEnableLayoutMarginBottom.set(k25);
    }
    get _privateEnableLayoutDuration() {
        return this.___privateEnableLayoutDuration.get();
    }
    set _privateEnableLayoutDuration(j25) {
        this.___privateEnableLayoutDuration.set(j25);
    }
    listenerEnableRefresh() {
        if (this.onRefresh && this.enableRefresh) {
            this._privateHeaderMarginTop = -this._refreshHeaderAttr.height;
        }
    }
    listenerController() {
        if (this.controller.closeRefresh
            && this._privateRefreshLayoutStatus == RefreshLayoutStatus.Refreshing) {
            this.controller.closeRefresh = false;
            this._privateRefreshLayoutStatus = RefreshLayoutStatus.Finish;
            clearTimeout(this._privateEndRefreshTimeout);
            this._privateHeaderMarginDuration = this._privateAnimationDuration;
            this._privateEndRefreshTimeout = setTimeout(() => {
                this._privateHeaderMarginTop = -this._refreshHeaderAttr.height;
                this.changeScrollInteraction(true);
            }, this._privateAnimationDuration);
        }
        if (this.controller.closeLoadMore
            && this._privateLoadMoreLayoutStatus == LoadMoreLayoutStatus.Loading) {
            this.controller.closeLoadMore = false;
            this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Finish;
            clearTimeout(this._privateEndRefreshTimeout);
            this._privateEndRefreshTimeout = setTimeout(() => {
                this.changeScrollInteraction(true);
                if (this.slideDisplayLoadData) {
                    this._privateHeaderMarginDuration = 0;
                    if (this.isChildViewHeightUndefined) {
                        const contentOffset = this.contentScroller?.currentOffset();
                        if (contentOffset) {
                            this.contentScroller.scrollTo({
                                xOffset: 0,
                                yOffset: contentOffset.yOffset + this._loadMoreFooterAttr.height,
                            });
                        }
                    }
                    else {
                        const childOffset = this.childScroller?.currentOffset();
                        if (childOffset) {
                            this.childScroller.scrollTo({
                                xOffset: 0,
                                yOffset: childOffset.yOffset + this._loadMoreFooterAttr.height,
                            });
                        }
                    }
                }
                else {
                    this._privateHeaderMarginDuration = this._privateAnimationDuration;
                }
                this._privateHeaderMarginBottom = -this._loadMoreFooterAttr.height;
                if (this.isListItemGroup != undefined && this.isListItemGroup) {
                    this.refreshPosition = RefreshPositionEnum.CENTER;
                }
            }, this._privateAnimationDuration);
        }
        if (this.controller.getEdge() != undefined) {
            if (this.onRefreshScrollEdge != undefined) {
                this.onRefreshScrollEdge(this.controller.getEdge());
            }
            this.contentScroller.scrollEdge(this.controller.getEdge());
            this.controller?.scrollEdge(undefined);
        }
        if (this.controller.getScrollToIndex() != undefined) {
            if (this.onRefreshScrollToIndex != undefined) {
                this.onRefreshScrollToIndex(this.controller.getScrollToIndex());
            }
            this.controller?.scrollToIndex(undefined);
        }
        if (this.controller.isAutoRefresh) {
            this.controller.isAutoRefresh = false;
            this.autoRefresh();
        }
        if (this.controller.isScrollBottom && this.isListItemGroup != undefined && this.isListItemGroup) {
            this.controller.isScrollBottom = false;
            this.refreshPosition = RefreshPositionEnum.BOTTOM;
        }
        if (this.controller.isAutoLoadMore) {
            this.controller.isAutoLoadMore = false;
            if (this.onLoadMore != undefined) {
                this.onLoadMore();
            }
        }
        this._privateIsNothingFixedBottom = this.controller.isNothingFixedBottom;
    }
    autoRefresh() {
        if (this.enableRefresh && this.onRefresh != undefined) {
            this._privateRotateAngle = 0;
            this.changeScrollInteraction(false);
            this._privateRefreshLayoutStatus = RefreshLayoutStatus.Pulling;
            this._privateHeaderMarginDuration = this._privateAnimationDuration;
            clearTimeout(this.autoRefresh0Id);
            clearTimeout(this.autoRefresh1Id);
            this.autoRefresh0Id = setTimeout(() => {
                this._privateHeaderMarginTop = 0;
                this._privateRefreshLayoutStatus = RefreshLayoutStatus.Release;
            }, 200);
            this.autoRefresh1Id = setTimeout(() => {
                this._privateRotateAngle = 180;
                this._privateRefreshLayoutStatus = RefreshLayoutStatus.Refreshing;
                this.onRefresh();
            }, 400);
        }
    }
    listenerRefreshLayoutStatus() {
        this.controller.setRefreshLayoutStatus(this._privateRefreshLayoutStatus);
    }
    listenerLoadMoreLayoutStatus() {
        this.controller.setLoadMoreLayoutStatus(this._privateLoadMoreLayoutStatus);
    }
    aboutToAppear() {
        window.getLastWindow(this.getUIContext().getHostContext()).then((f25) => {
            let g25 = window.AvoidAreaType.TYPE_NAVIGATION_INDICATOR;
            let h25 = f25.getWindowAvoidArea(g25);
            let i25 = px2vp(h25.bottomRect.height);
            this._privateNavigationBarHeight = i25;
        });
        if (this.refreshHeaderAttribute != null) {
            this.refreshHeaderAttribute(this._refreshHeaderAttr);
        }
        else {
            this._refreshHeaderAttr = RefreshConfig.getInstance().getRefreshHeaderAttr();
        }
        if (this.loadMoreFooterAttribute != null) {
            this.loadMoreFooterAttribute(this._loadMoreFooterAttr);
        }
        if (this.onRefresh && this.enableRefresh) {
            this._privateHeaderMarginTop = -this._refreshHeaderAttr.height;
        }
        if (this.onLoadMore && this.enableLoadMore) {
            this._privateHeaderMarginBottom = -this._loadMoreFooterAttr.height;
        }
        if (this.useMarkStickyPosition != undefined) {
            this.changeStickyNestedScroll({
                scrollForward: NestedScrollMode.SELF_FIRST,
                scrollBackward: NestedScrollMode.SELF_FIRST
            });
        }
        if (this.isRefreshTopSticky) {
            this.isRefreshSticky = true;
        }
        if (this.refreshHeight != -1) {
            this.refreshScrollModifier.height = this.refreshHeight;
        }
        else {
            this.refreshScrollModifier.height = this.layoutHeight;
        }
        this.refreshScrollModifier.isAdaptiveHeight = this.isAdaptiveHeight;
        this.contentScrollModifier.isAdaptiveHeight = this.isAdaptiveHeight;
    }
    initialRender() {
        this.observeComponentCreation2((o24, p24) => {
            Scroll.create(this.scroller);
            Scroll.width(ObservedObject.GetRawObject(this.layoutWidth));
            Scroll.attributeModifier.bind(this)(ObservedObject.GetRawObject(this.refreshScrollModifier));
            Scroll.onScroll(this.onScroll);
            Scroll.onWillScroll(this.onWillScroll);
            Scroll.onDidScroll(this.onDidScroll);
            Scroll.onScrollEdge(this.onScrollEdge);
            Scroll.onScrollStart(this.onScrollStart);
            Scroll.onScrollStop(this.onScrollStop);
            Scroll.onTouch(this.onScrollTouchEvent);
            Scroll.onReachStart(this.onReachStart);
            Scroll.onReachEnd(this.onReachEnd);
            Scroll.enabled(this.parentEnable);
            Scroll.scrollBar(BarState.Off);
            Scroll.nestedScroll(ObservedObject.GetRawObject(this.parentNestedScroll));
            Scroll.padding({ bottom: this._privateGlobalPositionMargin });
            Scroll.onAreaChange((d25, e25) => {
                if (this.onParentAreaChange != undefined) {
                    this.onParentAreaChange(d25, e25);
                }
                this._privateGlobalPositionMargin = Number(e25.position.y) - this._privateNavigationBarHeight;
                if (this.onGlobalPosition != undefined) {
                    this.onGlobalPosition(this._privateGlobalPositionMargin);
                }
            });
            Gesture.create(GesturePriority.Parallel);
            PanGesture.create(new PanGestureOptions({ direction: PanDirection.Up | PanDirection.Down }));
            PanGesture.onActionStart((c25) => {
                this._privateHeaderMarginDuration = 0;
                this._privateTouchRefreshHeight = 0;
                this._privateTouchDownY = c25.offsetY;
                this.controller.closeRefresh = false;
                this.controller.closeLoadMore = false;
                this._privateEnableLayoutDuration = 0;
            });
            PanGesture.onActionUpdate((q24) => {
                try {
                    let s24 = q24.offsetY - this._privateTouchDownY;
                    if (this.onScrollDirection != undefined) {
                        this.onScrollDirection(s24 > 0);
                    }
                    if (this.onScrollTouch != null) {
                        this.onScrollTouch(s24);
                    }
                    let t24 = this.contentScroller.getItemRect(0).y;
                    if (this.onScrollDistance != undefined) {
                        this.onScrollDistance(t24);
                    }
                    let u24 = (t24 == 0);
                    let v24 = (!this.contentScroller.isAtEnd() && t24 != 0);
                    let w24 = this.contentScroller.isAtEnd();
                    if (this.isWebTop != undefined) {
                        u24 = this.isWebTop;
                        if (this.webScrollYOffset > q24.offsetY) {
                            this.webScrollYOffset = q24.offsetY;
                        }
                    }
                    if (this.useMarkStickyPosition != undefined) {
                        u24 = this.useMarkStickyPosition == RefreshPositionEnum.TOP;
                        v24 = this.refreshPosition == RefreshPositionEnum.CENTER;
                        w24 = this.refreshPosition == RefreshPositionEnum.BOTTOM;
                        if (this.useMarkStickyPosition == RefreshPositionEnum.BOTTOM
                            && this.refreshPosition == RefreshPositionEnum.TOP) {
                            if (s24 < 0) {
                                w24 = true;
                            }
                            else {
                                u24 = true;
                            }
                        }
                    }
                    else if (this.isRefreshTopSticky) {
                        u24 = this.refreshStickyPosition == RefreshPositionEnum.TOP;
                        v24 = this.refreshPosition == RefreshPositionEnum.CENTER;
                        w24 = this.refreshPosition == RefreshPositionEnum.BOTTOM;
                        if (this.isRefreshTopTitleSticky) {
                            u24 = this.refreshPosition == RefreshPositionEnum.TOP;
                        }
                        if (u24 && s24 <= 0) {
                            v24 = false;
                        }
                    }
                    else if (this.useMarkLocation && !this.groupNoSticky) {
                        u24 = this.refreshPosition == RefreshPositionEnum.TOP;
                        v24 = this.refreshPosition == RefreshPositionEnum.CENTER;
                        w24 = this.refreshPosition == RefreshPositionEnum.BOTTOM;
                    }
                    if (u24 && w24 && this.childScroller != undefined
                        && !this.showLoadingLayout
                        && !this.showEmptyLayout
                        && !this.showErrorLayout) {
                        v24 = this.refreshPosition == RefreshPositionEnum.CENTER;
                        w24 = this.childScroller.isAtEnd();
                    }
                    if (this.isRefreshSticky) {
                        if (s24 >= 0 && !u24) {
                            this._privateTouchDownY = q24.offsetY;
                        }
                    }
                    if (this.isEnableRefreshSpring && u24 && s24 >= 0 && !this.enableRefresh) {
                        this._privateEnableLayoutMarginTop = s24;
                    }
                    if (u24 && s24 >= 0 && this.enableRefresh && this.onRefresh != undefined) {
                        this.centerSticky();
                        if (this.isRefreshTopSticky) {
                            this.changeStickyNestedScroll({
                                scrollForward: NestedScrollMode.PARENT_FIRST,
                                scrollBackward: NestedScrollMode.SELF_FIRST
                            });
                        }
                        this._privatePrivateIsRefresh = true;
                        let a25 = s24;
                        if (this._privateTouchRefreshHeight != 0 && this.scroller.currentOffset().yOffset != 0) {
                            a25 = s24 - this.scroller.currentOffset().yOffset;
                        }
                        let b25 = this._refreshHeaderAttr.height;
                        if (!this.isScrollSpring) {
                            b25 = this._refreshHeaderAttr.height - 0.2;
                        }
                        if (a25 >= b25) {
                            this._privateRotateAngle = 180;
                            this._privateRefreshLayoutStatus = RefreshLayoutStatus.Release;
                            if (this.isScrollSpring) {
                                this._privateHeaderMarginTop = s24 - this._refreshHeaderAttr.height;
                                if (this.maxRefreshSpringDistance != -1 &&
                                    this._privateHeaderMarginTop > this.maxRefreshSpringDistance) {
                                    this._privateHeaderMarginTop = this.maxRefreshSpringDistance;
                                }
                            }
                            else {
                                this._privateTouchDownY = q24.offsetY - this._refreshHeaderAttr.height;
                                this._privateHeaderMarginTop = 0;
                            }
                            if (s24 > this._privateTouchRefreshHeight) {
                                this._privateTouchRefreshHeight = s24;
                            }
                        }
                        else {
                            this._privateRotateAngle = 0;
                            this._privateRefreshLayoutStatus = RefreshLayoutStatus.Pulling;
                            this._privateHeaderMarginTop = s24 - this._refreshHeaderAttr.height;
                        }
                    }
                    if (this.isEnableLoadMoreSpring && w24 && s24 < 0 && !this.enableLoadMore) {
                        this._privateEnableLayoutMarginBottom = Math.abs(s24);
                    }
                    if (w24 && s24 < 0 && this.enableLoadMore && this.onLoadMore != undefined
                        && !this._privateIsNothingFixedBottom) {
                        this.isBottomScroll = true;
                        if (this.useMarkStickyPosition != undefined) {
                            this.parentNestedScroll = {
                                scrollForward: NestedScrollMode.SELF_ONLY,
                                scrollBackward: NestedScrollMode.SELF_ONLY
                            };
                            this.changeStickyNestedScroll({
                                scrollForward: NestedScrollMode.SELF_FIRST,
                                scrollBackward: NestedScrollMode.PARENT_FIRST
                            });
                        }
                        this._privatePrivateIsRefresh = false;
                        let x24 = this._loadMoreFooterAttr.height;
                        let y24 = x24;
                        if (!this.isScrollSpring) {
                            y24 = x24 - 0.2;
                        }
                        let z24 = Math.abs(s24);
                        if (z24 > y24) {
                            if (this.isRefreshTopSticky) {
                                if (this.controller.isFooterNothing) {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                                }
                                else {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Release;
                                }
                            }
                            if (this.isScrollSpring) {
                                this._privateHeaderMarginBottom = -(this._loadMoreFooterAttr.height + s24);
                                if (this.maxLoadSpringDistance != -1 && this._privateHeaderMarginBottom > this.maxLoadSpringDistance) {
                                    this._privateHeaderMarginBottom = this.maxLoadSpringDistance;
                                }
                            }
                            else {
                                if (this.controller.isFooterNothing) {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                                }
                                else {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Release;
                                }
                                this._privateHeaderMarginBottom = 0;
                                this._privateTouchDownY = this._loadMoreFooterAttr.height + q24.offsetY;
                            }
                        }
                        else {
                            if (this.isRefreshTopSticky) {
                                if (this.controller.isFooterNothing) {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                                }
                                else {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
                                }
                            }
                            if (!this.isScrollSpring) {
                                if (this.controller.isFooterNothing) {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                                }
                                else {
                                    this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
                                }
                            }
                            this._privateHeaderMarginBottom = -(this._loadMoreFooterAttr.height + s24);
                        }
                    }
                    if (v24) {
                        this._privateTouchDownY = q24.offsetY;
                        this._privateHeaderMarginTop = -this._refreshHeaderAttr.height;
                        this.centerSticky();
                        if (this.isRefreshTopSticky) {
                            this.changeStickyNestedScroll({
                                scrollForward: s24 >= 0 ? NestedScrollMode.SELF_FIRST : NestedScrollMode.PARENT_FIRST,
                                scrollBackward: NestedScrollMode.SELF_FIRST
                            });
                        }
                        if (this._privateHeaderMarginBottom != -this._loadMoreFooterAttr.height
                            && this.isRefreshTopSticky) {
                            if (this._privateHeaderMarginBottom >= -this._loadMoreFooterAttr.height) {
                                if (s24 >= 0) {
                                    this.changeEnableScrollInteraction(false);
                                }
                                else {
                                    this.changeEnableScrollInteraction(true);
                                }
                                this._privateHeaderMarginBottom = -q24.offsetY - this._loadMoreFooterAttr.height;
                            }
                            else {
                                this.changeEnableScrollInteraction(true);
                            }
                            if (this._privateHeaderMarginBottom >= 0) {
                                this.changeLoadMoreStatus(true);
                            }
                            else {
                                this.changeLoadMoreStatus(false);
                            }
                        }
                    }
                }
                catch (r24) {
                }
            });
            PanGesture.onActionEnd(() => {
                this.actionEnd();
            });
            PanGesture.onActionCancel(() => {
                this.actionEnd();
            });
            PanGesture.pop();
            Gesture.pop();
        }, Scroll);
        this.observeComponentCreation2((m24, n24) => {
            Column.create();
        }, Column);
        this.observeComponentCreation2((w23, x23) => {
            If.create();
            if (this.onRefresh != undefined && this.enableRefresh) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((k24, l24) => {
                        Column.create();
                        Context.animation({
                            duration: this._privateHeaderMarginDuration,
                        });
                        Column.width("100%");
                        Column.height(this._refreshHeaderAttr.height);
                        Column.margin({ top: this._privateHeaderMarginTop });
                        Context.animation(null);
                    }, Column);
                    this.observeComponentCreation2((y23, z23) => {
                        If.create();
                        if (this.headerRefreshLayout != undefined) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.headerRefreshLayout.bind(this)(makeBuilderParameterProxy("headerRefreshLayout", { status: () => (this["___privateRefreshLayoutStatus"] ? this["___privateRefreshLayoutStatus"] : this["_privateRefreshLayoutStatus"]) }));
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((a24, b24) => {
                                    If.create();
                                    if (this._refreshHeaderAttr.headerType == RefreshHeaderType.DEFAULT) {
                                        this.ifElseBranchUpdateFunction(0, () => {
                                            {
                                                this.observeComponentCreation2((g24, h24) => {
                                                    if (h24) {
                                                        let i24 = new RefreshDefaultHeader(this, {
                                                            refreshStatus: this._privateRefreshLayoutStatus,
                                                            rotateAngle: this._privateRotateAngle,
                                                            refreshHeaderAttr: this._refreshHeaderAttr
                                                        }, undefined, g24, () => { }, { page: "refresh/src/main/ets/RefreshLayout.ets", line: 366, col: 17 });
                                                        ViewPU.create(i24);
                                                        let j24 = () => {
                                                            return {
                                                                refreshStatus: this._privateRefreshLayoutStatus,
                                                                rotateAngle: this._privateRotateAngle,
                                                                refreshHeaderAttr: this._refreshHeaderAttr
                                                            };
                                                        };
                                                        i24.paramsGenerator_ = j24;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(g24, {
                                                            refreshStatus: this._privateRefreshLayoutStatus,
                                                            rotateAngle: this._privateRotateAngle
                                                        });
                                                    }
                                                }, { name: "RefreshDefaultHeader" });
                                            }
                                        });
                                    }
                                    else if (this._refreshHeaderAttr.headerType == RefreshHeaderType.POINTS) {
                                        this.ifElseBranchUpdateFunction(1, () => {
                                            {
                                                this.observeComponentCreation2((c24, d24) => {
                                                    if (d24) {
                                                        let e24 = new RefreshHeaderPoints(this, {
                                                            refreshStatus: this._privateRefreshLayoutStatus,
                                                            refreshHeaderAttr: this._refreshHeaderAttr
                                                        }, undefined, c24, () => { }, { page: "refresh/src/main/ets/RefreshLayout.ets", line: 372, col: 17 });
                                                        ViewPU.create(e24);
                                                        let f24 = () => {
                                                            return {
                                                                refreshStatus: this._privateRefreshLayoutStatus,
                                                                refreshHeaderAttr: this._refreshHeaderAttr
                                                            };
                                                        };
                                                        e24.paramsGenerator_ = f24;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(c24, {
                                                            refreshStatus: this._privateRefreshLayoutStatus
                                                        });
                                                    }
                                                }, { name: "RefreshHeaderPoints" });
                                            }
                                        });
                                    }
                                    else {
                                        this.ifElseBranchUpdateFunction(2, () => {
                                        });
                                    }
                                }, If);
                                If.pop();
                            });
                        }
                    }, If);
                    If.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((s23, t23) => {
            Scroll.create(this.contentScroller);
            Context.animation({ duration: this._privateEnableLayoutDuration });
            Scroll.margin({ top: this._privateEnableLayoutMarginTop, bottom: this._privateEnableLayoutMarginBottom });
            Context.animation(null);
            Scroll.onAreaChange(() => {
                if (this.onContentScroller != undefined) {
                    this.onContentScroller(this.contentScroller);
                }
            });
            Scroll.onScroll(this.onContentScroll);
            Scroll.onWillScroll(this.onContentWillScroll);
            Scroll.onDidScroll(this.onContentDidScroll);
            Scroll.onScrollEdge(this.onContentScrollEdge);
            Scroll.onScrollStart(this.onContentScrollStart);
            Scroll.onScrollStop(this.onContentScrollStop);
            Scroll.onTouch(this.onContentScrollTouchEvent);
            Scroll.align(Alignment.TopStart);
            Scroll.width("100%");
            Scroll.attributeModifier.bind(this)(ObservedObject.GetRawObject(this.contentScrollModifier));
            Scroll.scrollBar(this.scrollBarState);
            Scroll.edgeEffect((this.onRefresh == undefined && this.onLoadMore == undefined) ? this.parentEdgeEffect :
                EdgeEffect.None);
            Scroll.nestedScroll({
                scrollForward: NestedScrollMode.PARENT_FIRST,
                scrollBackward: NestedScrollMode.PARENT_FIRST
            });
            Scroll.onReachStart(() => {
                this.refreshStickyPosition = RefreshPositionEnum.TOP;
                if (this.onContentReachStart != undefined) {
                    this.onContentReachStart();
                }
            });
            Scroll.onReachEnd(() => {
                this.refreshStickyPosition = RefreshPositionEnum.BOTTOM;
                if (this.onContentReachEnd != undefined) {
                    this.onContentReachEnd();
                }
            });
            Scroll.onScrollFrameBegin((u23, v23) => {
                if ((this.refreshStickyPosition == RefreshPositionEnum.TOP && u23 <= 0) || (this.refreshStickyPosition == RefreshPositionEnum.BOTTOM && u23 >= 0)) {
                    return { offsetRemain: u23 };
                }
                this.refreshStickyPosition = RefreshPositionEnum.CENTER;
                return { offsetRemain: u23 };
            });
        }, Scroll);
        this.observeComponentCreation2((q23, r23) => {
            Column.create();
            Column.width("100%");
        }, Column);
        this.observeComponentCreation2((o23, p23) => {
            If.create();
            if (this.itemHeaderLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.itemHeaderLayout.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((k23, l23) => {
            If.create();
            if (this.showLoadingLayout && this.loadingLayout != undefined && this.itemLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((m23, n23) => {
                        Stack.create();
                        Stack.alignContent(Alignment.TopStart);
                    }, Stack);
                    this.itemLayout.bind(this)();
                    this.loadingLayout.bind(this)();
                    Stack.pop();
                });
            }
            else if (this.showEmptyLayout && this.emptyLayout != undefined) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.emptyLayout.bind(this)();
                });
            }
            else if (this.showErrorLayout && this.errorLayout != undefined) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.errorLayout.bind(this)();
                });
            }
            else if (this.itemLayout != undefined) {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.itemLayout.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(4, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((i23, j23) => {
            If.create();
            if (this.itemFooterLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.itemFooterLayout.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((g23, h23) => {
            If.create();
            if (this._privateIsNothingFixedBottom) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.refreshFooterView.bind(this)(this);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
        this.observeComponentCreation2((e23, f23) => {
            If.create();
            if (this.onLoadMore != undefined && this.enableLoadMore && !this._privateIsNothingFixedBottom) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.refreshFooterView.bind(this)(this);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
    }
    centerSticky() {
        if (this.useMarkStickyPosition != undefined) {
            this.changeStickyNestedScroll({
                scrollForward: NestedScrollMode.PARENT_FIRST,
                scrollBackward: NestedScrollMode.SELF_FIRST
            });
            this.parentNestedScroll = {
                scrollForward: NestedScrollMode.SELF_FIRST,
                scrollBackward: NestedScrollMode.SELF_FIRST
            };
        }
    }
    changeStickyNestedScroll(d23) {
        if (!this.isRefreshSticky) {
            return;
        }
        if (this.onStickyNestedScroll != undefined) {
            this.onStickyNestedScroll(d23);
        }
    }
    actionEnd() {
        if (this.isEnableRefreshSpring) {
            this._privateEnableLayoutDuration = 200;
            this._privateEnableLayoutMarginTop = 0;
        }
        if (this.isEnableLoadMoreSpring) {
            this._privateEnableLayoutDuration = 200;
            this._privateEnableLayoutMarginBottom = 0;
        }
        this.isBottomScroll = false;
        this.changeEnableScrollInteraction(true);
        this._privateHeaderMarginDuration = this._privateAnimationDuration;
        if (this._privatePrivateIsRefresh) {
            if (this._privateRefreshLayoutStatus == RefreshLayoutStatus.Pulling) {
                this._privateHeaderMarginTop = -this._refreshHeaderAttr.height;
            }
            else if (this._privateRefreshLayoutStatus == RefreshLayoutStatus.Release) {
                this._privateHeaderMarginTop = 0;
                this._privateRefreshLayoutStatus = RefreshLayoutStatus.Refreshing;
                this.onRefresh();
                this.changeScrollInteraction(!this.isPullDownProhibitTouch);
            }
        }
        else {
            if (this._privateLoadMoreLayoutStatus == LoadMoreLayoutStatus.Release) {
                this._privateHeaderMarginBottom = 0;
                this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Loading;
                this.onLoadMore();
                this.changeScrollInteraction(!this.isPullUpProhibitTouch);
            }
            else {
                this._privateHeaderMarginBottom = -this._loadMoreFooterAttr.height;
            }
        }
    }
    changeLoadMoreStatus(c23) {
        if (this.controller.isFooterNothing) {
            this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
        }
        else {
            if (c23) {
                this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Release;
            }
            else {
                this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
            }
        }
    }
    changeScrollInteraction(b23) {
        this.parentEnable = b23;
    }
    changeEnableScrollInteraction(a23) {
        if (this.enableScrollInteraction != undefined) {
            this.enableScrollInteraction(a23);
        }
    }
    refreshFooterView(n22, o22 = null) {
        this.observeComponentCreation2((v22, w22) => {
            Column.create();
            Context.animation({
                duration: this._privateHeaderMarginDuration,
            });
            Column.height(this._loadMoreFooterAttr.height);
            Column.margin({ bottom: this._privateIsNothingFixedBottom ? 0 : this._privateHeaderMarginBottom });
            Context.animation(null);
            Column.onAreaChange((x22, y22) => {
                if (!this.isBottomScroll || !this.isScrollSpring || this.isRefreshTopSticky) {
                    return;
                }
                let z22 = Number(y22.globalPosition.y);
                if (n22.isRefreshSticky) {
                    if (n22.upFirstScrollOffset == -1 && n22.refreshStickyPosition == RefreshPositionEnum.BOTTOM) {
                        n22.upFirstScrollOffset = z22;
                    }
                    if (n22.upFirstScrollOffset != -1) {
                        if (n22.upFirstScrollOffset - z22 > n22._loadMoreFooterAttr.height) {
                            if (n22.controller.isFooterNothing) {
                                n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                            }
                            else {
                                n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Release;
                            }
                        }
                        else {
                            if (n22.controller.isFooterNothing) {
                                n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                            }
                            else {
                                n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
                            }
                        }
                    }
                }
                else {
                    if (n22.upFirstScrollOffset == -1) {
                        n22.upFirstScrollOffset = z22;
                    }
                    if (n22.upFirstScrollOffset - z22 > n22._loadMoreFooterAttr.height) {
                        if (n22.controller.isFooterNothing) {
                            n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                        }
                        else {
                            n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Release;
                        }
                    }
                    else {
                        if (n22.controller.isFooterNothing) {
                            n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                        }
                        else {
                            n22._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
                        }
                    }
                }
            });
        }, Column);
        this.observeComponentCreation2((p22, q22) => {
            If.create();
            if (this.footerLoadLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.footerLoadLayout.bind(this)(makeBuilderParameterProxy("footerLoadLayout", { status: () => (this["___privateLoadMoreLayoutStatus"] ? this["___privateLoadMoreLayoutStatus"] : this["_privateLoadMoreLayoutStatus"]) }));
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((r22, s22) => {
                            if (s22) {
                                let t22 = new RefreshDefaultFooter(this, {
                                    loadMoreStatus: this._privateIsNothingFixedBottom ? LoadMoreLayoutStatus.FooterNothing :
                                        this._privateLoadMoreLayoutStatus,
                                    loadMoreFooterAttr: this._loadMoreFooterAttr
                                }, undefined, r22, () => { }, { page: "refresh/src/main/ets/RefreshLayout.ets", line: 924, col: 9 });
                                ViewPU.create(t22);
                                let u22 = () => {
                                    return {
                                        loadMoreStatus: this._privateIsNothingFixedBottom ? LoadMoreLayoutStatus.FooterNothing :
                                            this._privateLoadMoreLayoutStatus,
                                        loadMoreFooterAttr: this._loadMoreFooterAttr
                                    };
                                };
                                t22.paramsGenerator_ = u22;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(r22, {
                                    loadMoreStatus: this._privateIsNothingFixedBottom ? LoadMoreLayoutStatus.FooterNothing :
                                        this._privateLoadMoreLayoutStatus
                                });
                            }
                        }, { name: "RefreshDefaultFooter" });
                    }
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
}
