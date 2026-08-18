if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
import { LoadMoreFooterAttr } from '../attribute/LoadMoreFooterAttr';
import { RefreshHeaderAttr } from '../attribute/RefreshHeaderAttr';
import { RefreshConfig } from '../config/RefreshConfig';
import { LoadMoreLayoutStatus } from '../constants/LoadMoreLayoutStatus';
import { RefreshHeaderType } from '../constants/RefreshHeaderType';
import { RefreshLayoutStatus } from '../constants/RefreshLayoutStatus';
import { RefreshController } from '../controller/RefreshController';
import { RefreshDefaultFooter } from '../view/RefreshDefaultFooter';
import { RefreshDefaultHeader } from '../view/RefreshDefaultHeader';
import { RefreshHeaderPoints } from '../view/RefreshHeaderPoints';
export class FloorRefreshLayout extends ViewPU {
    constructor(n4, o4, p4, q4 = -1, r4 = undefined, s4) {
        super(n4, p4, q4, s4);
        if (typeof r4 === "function") {
            this.paramsGenerator_ = r4;
        }
        this.layoutWidth = "100%";
        this.layoutHeight = "100%";
        this._refreshHeaderAttr = new RefreshHeaderAttr();
        this.refreshHeaderAttribute = undefined;
        this._loadMoreFooterAttr = new LoadMoreFooterAttr();
        this.loadMoreFooterAttribute = undefined;
        this.itemLayout = undefined;
        this.headerRefreshLayout = undefined;
        this.footerLoadLayout = undefined;
        this.onRefresh = undefined;
        this.onLoadMore = undefined;
        this.__controller = new ObservedPropertyObjectPU(new RefreshController(), this, "controller");
        this.___privateRefreshLayoutStatus = new SynchedPropertySimpleOneWayPU(o4._privateRefreshLayoutStatus, this, "_privateRefreshLayoutStatus");
        this.___privateLoadMoreLayoutStatus = new ObservedPropertySimplePU(LoadMoreLayoutStatus.Finish, this, "_privateLoadMoreLayoutStatus");
        this._privateTouchDownY = 0;
        this._privateTouchUpY = 0;
        this.___privateHeaderMarginTop = new ObservedPropertySimplePU(0, this, "_privateHeaderMarginTop");
        this.___privateHeaderMarginDuration = new ObservedPropertySimplePU(0, this, "_privateHeaderMarginDuration");
        this.___privateRotateAngle = new ObservedPropertySimplePU(0, this, "_privateRotateAngle");
        this.___privateFooterMarginBottom = new ObservedPropertySimplePU(0, this, "_privateFooterMarginBottom");
        this.___privateFooterMarginDuration = new ObservedPropertySimplePU(0, this, "_privateFooterMarginDuration");
        this._privatePrivateIsRefresh = true;
        this._privateTouchRefreshHeight = 0;
        this._privateTouchLoadingHeight = 0;
        this.enableScrollInteraction = undefined;
        this.onScrollTouch = undefined;
        this.onGlobalPosition = undefined;
        this.__enableRefresh = new SynchedPropertySimpleOneWayPU(o4.enableRefresh, this, "enableRefresh");
        this.__enableLoadMore = new SynchedPropertySimpleOneWayPU(o4.enableLoadMore, this, "enableLoadMore");
        this.__parentNestedScroll = new ObservedPropertyObjectPU(undefined, this, "parentNestedScroll");
        this.onScroll = undefined;
        this.onScrollEdge = undefined;
        this.onScrollStart = undefined;
        this.onScrollStop = undefined;
        this.onScrollTouchEvent = undefined;
        this.scroller = undefined;
        this.onRefreshScrollEdge = undefined;
        this.onRefreshScrollToIndex = undefined;
        this.emptyLayout = undefined;
        this.errorLayout = undefined;
        this.loadingLayout = undefined;
        this.__showEmptyLayout = new SynchedPropertySimpleOneWayPU(o4.showEmptyLayout, this, "showEmptyLayout");
        this.__showErrorLayout = new SynchedPropertySimpleOneWayPU(o4.showErrorLayout, this, "showErrorLayout");
        this.__showLoadingLayout = new SynchedPropertySimpleOneWayPU(o4.showLoadingLayout, this, "showLoadingLayout");
        this.onScrollDirection = undefined;
        this.scrollSpringHeight = undefined;
        this.___privateEnabled = new ObservedPropertySimplePU(true, this, "_privateEnabled");
        this.isSecondFloorScroll = false;
        this.___privateEnableScrollInteraction = new ObservedPropertySimplePU(true, this, "_privateEnableScrollInteraction");
        this._privateEndRefreshTimeout = -1;
        this.setInitiallyProvidedValue(o4);
        this.declareWatch("controller", this.listenerController);
        this.declareWatch("_privateRefreshLayoutStatus", this.listenerRefreshLayoutStatus);
        this.declareWatch("_privateLoadMoreLayoutStatus", this.listenerLoadMoreLayoutStatus);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(m4) {
        if (m4.layoutWidth !== undefined) {
            this.layoutWidth = m4.layoutWidth;
        }
        if (m4.layoutHeight !== undefined) {
            this.layoutHeight = m4.layoutHeight;
        }
        if (m4._refreshHeaderAttr !== undefined) {
            this._refreshHeaderAttr = m4._refreshHeaderAttr;
        }
        if (m4.refreshHeaderAttribute !== undefined) {
            this.refreshHeaderAttribute = m4.refreshHeaderAttribute;
        }
        if (m4._loadMoreFooterAttr !== undefined) {
            this._loadMoreFooterAttr = m4._loadMoreFooterAttr;
        }
        if (m4.loadMoreFooterAttribute !== undefined) {
            this.loadMoreFooterAttribute = m4.loadMoreFooterAttribute;
        }
        if (m4.itemLayout !== undefined) {
            this.itemLayout = m4.itemLayout;
        }
        if (m4.headerRefreshLayout !== undefined) {
            this.headerRefreshLayout = m4.headerRefreshLayout;
        }
        if (m4.footerLoadLayout !== undefined) {
            this.footerLoadLayout = m4.footerLoadLayout;
        }
        if (m4.onRefresh !== undefined) {
            this.onRefresh = m4.onRefresh;
        }
        if (m4.onLoadMore !== undefined) {
            this.onLoadMore = m4.onLoadMore;
        }
        if (m4.controller !== undefined) {
            this.controller = m4.controller;
        }
        if (m4._privateRefreshLayoutStatus === undefined) {
            this.___privateRefreshLayoutStatus.set(RefreshLayoutStatus.Finish);
        }
        if (m4._privateLoadMoreLayoutStatus !== undefined) {
            this._privateLoadMoreLayoutStatus = m4._privateLoadMoreLayoutStatus;
        }
        if (m4._privateTouchDownY !== undefined) {
            this._privateTouchDownY = m4._privateTouchDownY;
        }
        if (m4._privateTouchUpY !== undefined) {
            this._privateTouchUpY = m4._privateTouchUpY;
        }
        if (m4._privateHeaderMarginTop !== undefined) {
            this._privateHeaderMarginTop = m4._privateHeaderMarginTop;
        }
        if (m4._privateHeaderMarginDuration !== undefined) {
            this._privateHeaderMarginDuration = m4._privateHeaderMarginDuration;
        }
        if (m4._privateRotateAngle !== undefined) {
            this._privateRotateAngle = m4._privateRotateAngle;
        }
        if (m4._privateFooterMarginBottom !== undefined) {
            this._privateFooterMarginBottom = m4._privateFooterMarginBottom;
        }
        if (m4._privateFooterMarginDuration !== undefined) {
            this._privateFooterMarginDuration = m4._privateFooterMarginDuration;
        }
        if (m4._privatePrivateIsRefresh !== undefined) {
            this._privatePrivateIsRefresh = m4._privatePrivateIsRefresh;
        }
        if (m4._privateTouchRefreshHeight !== undefined) {
            this._privateTouchRefreshHeight = m4._privateTouchRefreshHeight;
        }
        if (m4._privateTouchLoadingHeight !== undefined) {
            this._privateTouchLoadingHeight = m4._privateTouchLoadingHeight;
        }
        if (m4.enableScrollInteraction !== undefined) {
            this.enableScrollInteraction = m4.enableScrollInteraction;
        }
        if (m4.onScrollTouch !== undefined) {
            this.onScrollTouch = m4.onScrollTouch;
        }
        if (m4.onGlobalPosition !== undefined) {
            this.onGlobalPosition = m4.onGlobalPosition;
        }
        if (m4.enableRefresh === undefined) {
            this.__enableRefresh.set(true);
        }
        if (m4.enableLoadMore === undefined) {
            this.__enableLoadMore.set(true);
        }
        if (m4.parentNestedScroll !== undefined) {
            this.parentNestedScroll = m4.parentNestedScroll;
        }
        if (m4.onScroll !== undefined) {
            this.onScroll = m4.onScroll;
        }
        if (m4.onScrollEdge !== undefined) {
            this.onScrollEdge = m4.onScrollEdge;
        }
        if (m4.onScrollStart !== undefined) {
            this.onScrollStart = m4.onScrollStart;
        }
        if (m4.onScrollStop !== undefined) {
            this.onScrollStop = m4.onScrollStop;
        }
        if (m4.onScrollTouchEvent !== undefined) {
            this.onScrollTouchEvent = m4.onScrollTouchEvent;
        }
        if (m4.scroller !== undefined) {
            this.scroller = m4.scroller;
        }
        if (m4.onRefreshScrollEdge !== undefined) {
            this.onRefreshScrollEdge = m4.onRefreshScrollEdge;
        }
        if (m4.onRefreshScrollToIndex !== undefined) {
            this.onRefreshScrollToIndex = m4.onRefreshScrollToIndex;
        }
        if (m4.emptyLayout !== undefined) {
            this.emptyLayout = m4.emptyLayout;
        }
        if (m4.errorLayout !== undefined) {
            this.errorLayout = m4.errorLayout;
        }
        if (m4.loadingLayout !== undefined) {
            this.loadingLayout = m4.loadingLayout;
        }
        if (m4.showEmptyLayout === undefined) {
            this.__showEmptyLayout.set(false);
        }
        if (m4.showErrorLayout === undefined) {
            this.__showErrorLayout.set(false);
        }
        if (m4.showLoadingLayout === undefined) {
            this.__showLoadingLayout.set(false);
        }
        if (m4.onScrollDirection !== undefined) {
            this.onScrollDirection = m4.onScrollDirection;
        }
        if (m4.scrollSpringHeight !== undefined) {
            this.scrollSpringHeight = m4.scrollSpringHeight;
        }
        if (m4._privateEnabled !== undefined) {
            this._privateEnabled = m4._privateEnabled;
        }
        if (m4.isSecondFloorScroll !== undefined) {
            this.isSecondFloorScroll = m4.isSecondFloorScroll;
        }
        if (m4._privateEnableScrollInteraction !== undefined) {
            this._privateEnableScrollInteraction = m4._privateEnableScrollInteraction;
        }
        if (m4._privateEndRefreshTimeout !== undefined) {
            this._privateEndRefreshTimeout = m4._privateEndRefreshTimeout;
        }
    }
    updateStateVars(l4) {
        this.___privateRefreshLayoutStatus.reset(l4._privateRefreshLayoutStatus);
        this.__enableRefresh.reset(l4.enableRefresh);
        this.__enableLoadMore.reset(l4.enableLoadMore);
        this.__showEmptyLayout.reset(l4.showEmptyLayout);
        this.__showErrorLayout.reset(l4.showErrorLayout);
        this.__showLoadingLayout.reset(l4.showLoadingLayout);
    }
    purgeVariableDependenciesOnElmtId(k4) {
        this.__controller.purgeDependencyOnElmtId(k4);
        this.___privateRefreshLayoutStatus.purgeDependencyOnElmtId(k4);
        this.___privateLoadMoreLayoutStatus.purgeDependencyOnElmtId(k4);
        this.___privateHeaderMarginTop.purgeDependencyOnElmtId(k4);
        this.___privateHeaderMarginDuration.purgeDependencyOnElmtId(k4);
        this.___privateRotateAngle.purgeDependencyOnElmtId(k4);
        this.___privateFooterMarginBottom.purgeDependencyOnElmtId(k4);
        this.___privateFooterMarginDuration.purgeDependencyOnElmtId(k4);
        this.__enableRefresh.purgeDependencyOnElmtId(k4);
        this.__enableLoadMore.purgeDependencyOnElmtId(k4);
        this.__parentNestedScroll.purgeDependencyOnElmtId(k4);
        this.__showEmptyLayout.purgeDependencyOnElmtId(k4);
        this.__showErrorLayout.purgeDependencyOnElmtId(k4);
        this.__showLoadingLayout.purgeDependencyOnElmtId(k4);
        this.___privateEnabled.purgeDependencyOnElmtId(k4);
        this.___privateEnableScrollInteraction.purgeDependencyOnElmtId(k4);
    }
    aboutToBeDeleted() {
        this.__controller.aboutToBeDeleted();
        this.___privateRefreshLayoutStatus.aboutToBeDeleted();
        this.___privateLoadMoreLayoutStatus.aboutToBeDeleted();
        this.___privateHeaderMarginTop.aboutToBeDeleted();
        this.___privateHeaderMarginDuration.aboutToBeDeleted();
        this.___privateRotateAngle.aboutToBeDeleted();
        this.___privateFooterMarginBottom.aboutToBeDeleted();
        this.___privateFooterMarginDuration.aboutToBeDeleted();
        this.__enableRefresh.aboutToBeDeleted();
        this.__enableLoadMore.aboutToBeDeleted();
        this.__parentNestedScroll.aboutToBeDeleted();
        this.__showEmptyLayout.aboutToBeDeleted();
        this.__showErrorLayout.aboutToBeDeleted();
        this.__showLoadingLayout.aboutToBeDeleted();
        this.___privateEnabled.aboutToBeDeleted();
        this.___privateEnableScrollInteraction.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    get controller() {
        return this.__controller.get();
    }
    set controller(j4) {
        this.__controller.set(j4);
    }
    get _privateRefreshLayoutStatus() {
        return this.___privateRefreshLayoutStatus.get();
    }
    set _privateRefreshLayoutStatus(i4) {
        this.___privateRefreshLayoutStatus.set(i4);
    }
    get _privateLoadMoreLayoutStatus() {
        return this.___privateLoadMoreLayoutStatus.get();
    }
    set _privateLoadMoreLayoutStatus(h4) {
        this.___privateLoadMoreLayoutStatus.set(h4);
    }
    get _privateHeaderMarginTop() {
        return this.___privateHeaderMarginTop.get();
    }
    set _privateHeaderMarginTop(g4) {
        this.___privateHeaderMarginTop.set(g4);
    }
    get _privateHeaderMarginDuration() {
        return this.___privateHeaderMarginDuration.get();
    }
    set _privateHeaderMarginDuration(f4) {
        this.___privateHeaderMarginDuration.set(f4);
    }
    get _privateRotateAngle() {
        return this.___privateRotateAngle.get();
    }
    set _privateRotateAngle(e4) {
        this.___privateRotateAngle.set(e4);
    }
    get _privateFooterMarginBottom() {
        return this.___privateFooterMarginBottom.get();
    }
    set _privateFooterMarginBottom(d4) {
        this.___privateFooterMarginBottom.set(d4);
    }
    get _privateFooterMarginDuration() {
        return this.___privateFooterMarginDuration.get();
    }
    set _privateFooterMarginDuration(c4) {
        this.___privateFooterMarginDuration.set(c4);
    }
    get enableRefresh() {
        return this.__enableRefresh.get();
    }
    set enableRefresh(b4) {
        this.__enableRefresh.set(b4);
    }
    get enableLoadMore() {
        return this.__enableLoadMore.get();
    }
    set enableLoadMore(a4) {
        this.__enableLoadMore.set(a4);
    }
    get parentNestedScroll() {
        return this.__parentNestedScroll.get();
    }
    set parentNestedScroll(z3) {
        this.__parentNestedScroll.set(z3);
    }
    get showEmptyLayout() {
        return this.__showEmptyLayout.get();
    }
    set showEmptyLayout(y3) {
        this.__showEmptyLayout.set(y3);
    }
    get showErrorLayout() {
        return this.__showErrorLayout.get();
    }
    set showErrorLayout(x3) {
        this.__showErrorLayout.set(x3);
    }
    get showLoadingLayout() {
        return this.__showLoadingLayout.get();
    }
    set showLoadingLayout(w3) {
        this.__showLoadingLayout.set(w3);
    }
    get _privateEnabled() {
        return this.___privateEnabled.get();
    }
    set _privateEnabled(v3) {
        this.___privateEnabled.set(v3);
    }
    get _privateEnableScrollInteraction() {
        return this.___privateEnableScrollInteraction.get();
    }
    set _privateEnableScrollInteraction(u3) {
        this.___privateEnableScrollInteraction.set(u3);
    }
    listenerRefreshLayoutStatus() {
        this.controller.setRefreshLayoutStatus(this._privateRefreshLayoutStatus);
    }
    listenerLoadMoreLayoutStatus() {
        this.controller.setLoadMoreLayoutStatus(this._privateLoadMoreLayoutStatus);
    }
    listenerController() {
        if (this.controller.closeRefresh) {
            this.endRefresh(true);
        }
        if (this.controller.closeLoadMore) {
            this.endLoading(true);
        }
        if (this.controller.getEdge() != undefined) {
            if (this.onRefreshScrollEdge != undefined) {
                this.onRefreshScrollEdge(this.controller.getEdge());
            }
            this.controller?.scrollEdge(undefined);
        }
        if (this.controller.getScrollToIndex() != undefined) {
            if (this.onRefreshScrollToIndex != undefined) {
                this.onRefreshScrollToIndex(this.controller.getScrollToIndex());
            }
            this.controller?.scrollToIndex(undefined);
        }
        if (this.controller.isAutoRefresh) {
            this.autoRefresh();
            this.controller?.autoRefresh(false);
        }
    }
    aboutToAppear() {
        if (this.refreshHeaderAttribute != null) {
            this.refreshHeaderAttribute(this._refreshHeaderAttr);
        }
        else {
            this._refreshHeaderAttr = RefreshConfig.getInstance().getRefreshHeaderAttr();
        }
        if (this.loadMoreFooterAttribute != null) {
            this.loadMoreFooterAttribute(this._loadMoreFooterAttr);
        }
        this._privateHeaderMarginTop = -this._refreshHeaderAttr.height;
    }
    autoRefresh() {
        this._privateHeaderMarginDuration = 500;
        this.actionUpdate(this._refreshHeaderAttr.height - 1);
        setTimeout(() => {
            this.actionUpdate(this._refreshHeaderAttr.height);
        }, 300);
        setTimeout(() => {
            this.actionEnd();
        }, 500);
    }
    initialRender() {
        this.observeComponentCreation2((o3, p3) => {
            Column.create();
            Context.animation({
                duration: this._privateFooterMarginDuration,
                onFinish: () => {
                    this._privateFooterMarginDuration = 0;
                }
            });
            Column.enabled(this._privateEnabled);
            Column.width(this.layoutWidth);
            Column.height(this.layoutHeight);
            Column.padding({ bottom: this._privateFooterMarginBottom });
            Context.animation(null);
            Column.zIndex(-1);
            Gesture.create(GesturePriority.Parallel);
            PanGesture.create(new PanGestureOptions({ direction: PanDirection.Up | PanDirection.Down }));
            PanGesture.onActionStart((t3) => {
                if (t3 == undefined) {
                    return;
                }
                this._privateTouchDownY = t3?.offsetY;
                this._privateTouchUpY = t3?.offsetY;
                this.startRefresh();
                this.startLoading();
            });
            PanGesture.onActionUpdate((s3) => {
                if (s3 == undefined) {
                    return;
                }
                this.actionUpdate(s3.offsetY);
            });
            PanGesture.onActionEnd(() => {
                this.actionEnd();
            });
            PanGesture.onActionCancel(() => {
                this.actionEnd();
            });
            PanGesture.pop();
            Gesture.pop();
            Column.onAreaChange((q3, r3) => {
                if (this.onGlobalPosition != undefined) {
                    this.onGlobalPosition(Number(r3.globalPosition.y));
                }
            });
        }, Column);
        this.observeComponentCreation2((y2, z2) => {
            If.create();
            if (this.onRefresh != undefined && this.enableRefresh) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((m3, n3) => {
                        Column.create();
                        Context.animation({
                            duration: this._privateHeaderMarginDuration
                        });
                        Column.width(this._refreshHeaderAttr.width);
                        Column.height(this._refreshHeaderAttr.height);
                        Column.margin({ top: this._privateHeaderMarginTop });
                        Context.animation(null);
                    }, Column);
                    this.observeComponentCreation2((a3, b3) => {
                        If.create();
                        if (this.headerRefreshLayout != undefined) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.headerRefreshLayout.bind(this)(this._privateRefreshLayoutStatus);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((c3, d3) => {
                                    If.create();
                                    if (this._refreshHeaderAttr.headerType == RefreshHeaderType.DEFAULT) {
                                        this.ifElseBranchUpdateFunction(0, () => {
                                            {
                                                this.observeComponentCreation2((i3, j3) => {
                                                    if (j3) {
                                                        let k3 = new RefreshDefaultHeader(this, {
                                                            refreshStatus: this._privateRefreshLayoutStatus,
                                                            rotateAngle: this._privateRotateAngle,
                                                            refreshHeaderAttr: this._refreshHeaderAttr
                                                        }, undefined, i3, () => { }, { page: "refresh/src/main/ets/floor/FloorRefreshLayout.ets", line: 167, col: 15 });
                                                        ViewPU.create(k3);
                                                        let l3 = () => {
                                                            return {
                                                                refreshStatus: this._privateRefreshLayoutStatus,
                                                                rotateAngle: this._privateRotateAngle,
                                                                refreshHeaderAttr: this._refreshHeaderAttr
                                                            };
                                                        };
                                                        k3.paramsGenerator_ = l3;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(i3, {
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
                                                this.observeComponentCreation2((e3, f3) => {
                                                    if (f3) {
                                                        let g3 = new RefreshHeaderPoints(this, {
                                                            refreshStatus: this._privateRefreshLayoutStatus,
                                                            refreshHeaderAttr: this._refreshHeaderAttr
                                                        }, undefined, e3, () => { }, { page: "refresh/src/main/ets/floor/FloorRefreshLayout.ets", line: 173, col: 15 });
                                                        ViewPU.create(g3);
                                                        let h3 = () => {
                                                            return {
                                                                refreshStatus: this._privateRefreshLayoutStatus,
                                                                refreshHeaderAttr: this._refreshHeaderAttr
                                                            };
                                                        };
                                                        g3.paramsGenerator_ = h3;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(e3, {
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
        this.observeComponentCreation2((w2, x2) => {
            Scroll.create(this.scroller);
            Scroll.scrollBar(BarState.Off);
            Scroll.nestedScroll(ObservedObject.GetRawObject(this.parentNestedScroll));
            Scroll.onScroll(this.onScroll);
            Scroll.onScrollEdge(this.onScrollEdge);
            Scroll.onScrollStart(this.onScrollStart);
            Scroll.onScrollStop(this.onScrollStop);
            Scroll.onTouch(this.onScrollTouchEvent);
            Scroll.enableScrollInteraction(this._privateEnableScrollInteraction);
        }, Scroll);
        this.observeComponentCreation2((u2, v2) => {
            Column.create();
        }, Column);
        this.observeComponentCreation2((q2, r2) => {
            If.create();
            if (this.showEmptyLayout && this.emptyLayout != undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.emptyLayout.bind(this)();
                });
            }
            else if (this.showErrorLayout && this.errorLayout != undefined) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.errorLayout.bind(this)();
                });
            }
            else if (this.showLoadingLayout && this.loadingLayout != undefined) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.loadingLayout.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((s2, t2) => {
                        If.create();
                        if (this.itemLayout != undefined) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.itemLayout.bind(this)();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
        this.observeComponentCreation2((g2, h2) => {
            If.create();
            if (this.onLoadMore != undefined && this.enableLoadMore) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((o2, p2) => {
                        Column.create();
                    }, Column);
                    this.observeComponentCreation2((i2, j2) => {
                        If.create();
                        if (this.footerLoadLayout != undefined) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.footerLoadLayout.bind(this)(this._privateLoadMoreLayoutStatus);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                {
                                    this.observeComponentCreation2((k2, l2) => {
                                        if (l2) {
                                            let m2 = new RefreshDefaultFooter(this, {
                                                loadMoreStatus: this._privateLoadMoreLayoutStatus,
                                                loadMoreFooterAttr: this._loadMoreFooterAttr
                                            }, undefined, k2, () => { }, { page: "refresh/src/main/ets/floor/FloorRefreshLayout.ets", line: 220, col: 13 });
                                            ViewPU.create(m2);
                                            let n2 = () => {
                                                return {
                                                    loadMoreStatus: this._privateLoadMoreLayoutStatus,
                                                    loadMoreFooterAttr: this._loadMoreFooterAttr
                                                };
                                            };
                                            m2.paramsGenerator_ = n2;
                                        }
                                        else {
                                            this.updateStateVarsOfChildByElmtId(k2, {
                                                loadMoreStatus: this._privateLoadMoreLayoutStatus
                                            });
                                        }
                                    }, { name: "RefreshDefaultFooter" });
                                }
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
        Column.pop();
    }
    actionUpdate(z1) {
        if (this._privateRefreshLayoutStatus == RefreshLayoutStatus.Refreshing
            || this._privateLoadMoreLayoutStatus == LoadMoreLayoutStatus.Loading) {
            return;
        }
        let a2 = z1 - this._privateTouchDownY;
        if (this._privatePrivateIsRefresh && a2 < 0) {
            this.changeScrollInteraction(true);
        }
        if (this.onScrollTouch != null) {
            this.onScrollTouch(a2);
        }
        if (this.isSecondFloorScroll) {
            if (this.controller.isRefreshStart) {
                this._privateEnableScrollInteraction = a2 < 0;
            }
            else {
                this._privateEnableScrollInteraction = true;
            }
        }
        if (a2 > 0 && this.onRefresh != undefined && this.enableRefresh) {
            if (!this.controller.isRefreshStart) {
                this._privateTouchDownY = z1;
                return;
            }
            this._privatePrivateIsRefresh = true;
            this.changeScrollInteraction(false);
            let f2 = this._refreshHeaderAttr.height;
            if (this.scrollSpringHeight != undefined) {
                f2 = this.scrollSpringHeight;
            }
            if (a2 >= f2) {
                if (this.scrollSpringHeight == undefined) {
                    this._privateHeaderMarginTop = 0;
                    this._privateRefreshLayoutStatus = RefreshLayoutStatus.Release;
                    this._privateRotateAngle = 180;
                }
                if (a2 > this._privateTouchRefreshHeight) {
                    this._privateTouchDownY = z1 - f2;
                    this._privateTouchRefreshHeight = a2;
                }
            }
            else {
                if (this.scrollSpringHeight != undefined && a2 >= this._refreshHeaderAttr.height) {
                    this._privateRefreshLayoutStatus = RefreshLayoutStatus.Release;
                    this._privateRotateAngle = 180;
                }
                else {
                    this._privateRotateAngle = 0;
                    this._privateRefreshLayoutStatus = RefreshLayoutStatus.Pulling;
                }
                this._privateHeaderMarginTop = -(this._refreshHeaderAttr.height - a2);
            }
        }
        else if (a2 < 0 && this.onLoadMore != undefined && this.enableLoadMore) {
            if (!this.controller.isRefreshEnd && this._privateFooterMarginBottom == 0) {
                this._privateTouchUpY = z1;
                return;
            }
            this._privatePrivateIsRefresh = false;
            let b2 = z1 - this._privateTouchUpY;
            let c2 = Math.abs(b2);
            if (c2 >= this._privateTouchLoadingHeight) {
                this._privateTouchLoadingHeight = c2;
            }
            let d2 = this._privateTouchLoadingHeight - c2;
            let e2 = this._loadMoreFooterAttr.height;
            if (this.scrollSpringHeight != undefined) {
                e2 = this.scrollSpringHeight;
            }
            if (c2 >= e2) {
                if (this.scrollSpringHeight == undefined) {
                    if (d2 < 1) {
                        if (this.controller.isFooterNothing) {
                            this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                        }
                        else {
                            this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Release;
                        }
                    }
                    else {
                        this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
                    }
                }
                this._privateFooterMarginBottom = e2 - d2;
            }
            else {
                if (this.scrollSpringHeight != undefined
                    && this._privateFooterMarginBottom >= this._loadMoreFooterAttr.height) {
                    if (this.controller.isFooterNothing) {
                        this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                    }
                    else {
                        this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Release;
                    }
                }
                else {
                    if (this.controller.isFooterNothing) {
                        this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.FooterNothing;
                    }
                    else {
                        this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
                    }
                }
                this._privateFooterMarginBottom = c2 - d2;
            }
        }
        if (this.onScrollDirection != undefined) {
            this.onScrollDirection(this._privatePrivateIsRefresh);
        }
    }
    actionEnd() {
        if (this._privatePrivateIsRefresh) {
            if (this._privateRefreshLayoutStatus == RefreshLayoutStatus.Release) {
                if (this.scrollSpringHeight != undefined) {
                    this._privateHeaderMarginTop = 0;
                    this._privateHeaderMarginDuration = 300;
                }
                this._privateRefreshLayoutStatus = RefreshLayoutStatus.Refreshing;
                if (this.onRefresh != undefined && this.enableRefresh) {
                    this.onRefresh();
                }
            }
            else {
                if (this._privateRefreshLayoutStatus != RefreshLayoutStatus.Refreshing) {
                    this.endRefresh(false);
                }
            }
        }
        else {
            if (this._privateLoadMoreLayoutStatus == LoadMoreLayoutStatus.Release) {
                this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Loading;
                if (this.scrollSpringHeight != undefined) {
                    this._privateFooterMarginBottom = this._loadMoreFooterAttr.height;
                    this._privateFooterMarginDuration = 300;
                }
                this._privateEnabled = false;
                this.changeScrollInteraction(false);
                if (this.onLoadMore != undefined && this.enableLoadMore) {
                    this.onLoadMore();
                }
            }
            else {
                if (this._privateLoadMoreLayoutStatus != LoadMoreLayoutStatus.Loading) {
                    this.endLoading(false);
                }
            }
        }
    }
    startRefresh() {
        if (this._privateRefreshLayoutStatus != RefreshLayoutStatus.Refreshing) {
            this._privateHeaderMarginDuration = 0;
            this._privateRefreshLayoutStatus = RefreshLayoutStatus.Pulling;
            this.controller.closeRefresh = false;
        }
    }
    startLoading() {
        if (this._privateLoadMoreLayoutStatus != LoadMoreLayoutStatus.Loading) {
            this._privateFooterMarginDuration = 0;
            this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Pulling;
            this.controller.closeLoadMore = false;
        }
    }
    endRefresh(y1) {
        this.controller.closeRefresh = false;
        if (y1) {
            this._privateRefreshLayoutStatus = RefreshLayoutStatus.Finish;
        }
        this.changeScrollInteraction(true);
        clearTimeout(this._privateEndRefreshTimeout);
        this._privateEndRefreshTimeout = setTimeout(() => {
            this._privateHeaderMarginDuration = 200;
            this._privateHeaderMarginTop = -this._refreshHeaderAttr.height;
        }, y1 ? 300 : 0);
    }
    endLoading(x1) {
        this.controller.closeLoadMore = false;
        if (x1) {
            this._privateLoadMoreLayoutStatus = LoadMoreLayoutStatus.Finish;
        }
        this.changeScrollInteraction(true);
        this._privateEnabled = true;
        this._privateTouchLoadingHeight = 0;
        setTimeout(() => {
            this._privateFooterMarginBottom = 0;
            this._privateFooterMarginDuration = 200;
        }, x1 ? 300 : 0);
    }
    changeScrollInteraction(w1) {
        if (this.enableScrollInteraction != undefined) {
            this.enableScrollInteraction(w1);
        }
    }
    rerender() {
        this.updateDirtyElements();
    }
}
