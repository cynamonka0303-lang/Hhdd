/* React 19.3.1, github.com/facebook/react, licencja MIT (plik LICENSE obok). Złożone z kodu źródłowego skryptem zloz.mjs */
import {
  reportGlobalError_default
} from "./wspolne-GVAFNTPR.js";
import {
  assign_default,
  getComponentNameFromType,
  hasOwnProperty_default,
  isArray_default
} from "./wspolne-HSCY27DZ.js";
import {
  AffectedParentLayout,
  BeforeAndAfterMutationTransitionMask,
  BeforeMutationMask,
  Callback,
  ChildDeletion,
  Cloned,
  ContentReset,
  ContinuousEventPriority,
  DefaultEventPriority,
  DefaultLane,
  DeferredLane,
  DidCapture,
  DidDefer,
  DidPropagateContext,
  DiscreteEventPriority,
  ForceClientRender,
  ForceUpdateForLegacySuspense,
  Forked,
  FormReset,
  GestureLane,
  HostEffectMask,
  Hydrate,
  Hydrating,
  IdleEventPriority,
  IdleLane,
  IdlePriority,
  ImmediatePriority,
  Incomplete,
  LayoutMask,
  LayoutStatic,
  LifecycleEffectMask,
  LowPriority,
  MaySuspendCommit,
  MutationMask,
  NeedsPropagation,
  NoEventPriority,
  NoFlags,
  NoLane,
  NoLanes,
  NoTimestamp,
  NormalPriority,
  NormalPriority2,
  NotPending,
  OffscreenLane,
  Passive,
  PassiveMask,
  PassiveStatic,
  PassiveTransitionMask,
  PerformedWork,
  Placement,
  PlacementDEV,
  PortalStatic,
  ReactDOMSharedInternals_default,
  Ref,
  RefStatic,
  ScheduleRetry,
  SelectiveHydrationLane,
  ShouldCapture,
  ShouldSuspendCommit,
  Snapshot,
  SomeRetryLane,
  SomeTransitionLane,
  StaticMask,
  StoreConsistency,
  SyncLane,
  SyncUpdateLanes,
  TotalLanes,
  Update,
  UpdateLanes,
  UserBlockingPriority,
  ViewTransitionNamedMount,
  ViewTransitionNamedStatic,
  ViewTransitionStatic,
  ViewTransitionStaticParent,
  Visibility,
  addFiberToLanesMap,
  addTransitionToLanesMap,
  cancelCallback,
  checkIfRootIsPrerendering,
  claimNextRetryLane,
  claimNextTransitionDeferredLane,
  claimNextTransitionUpdateLane,
  clearTransitionsForLanes,
  clz32,
  createLaneMap,
  getBumpedLaneForHydration,
  getBumpedLaneForHydrationByLane,
  getCurrentPriorityLevel,
  getEntangledLanes,
  getGroupNameOfHighestPriorityLane,
  getHighestPriorityLane,
  getHighestPriorityPendingLanes,
  getLabelForLane,
  getLanesToRetrySynchronouslyOnError,
  getNextLanes,
  getNextLanesToFlushSync,
  getTransitionsForLanes,
  higherEventPriority,
  higherPriorityLane,
  includesBlockingLane,
  includesExpiredLane,
  includesIdleGroupLanes,
  includesLoadingIndicatorLanes,
  includesNonIdleWork,
  includesOnlyHydrationLanes,
  includesOnlyHydrationOrOffscreenLanes,
  includesOnlyNonUrgentLanes,
  includesOnlyOffscreenLanes,
  includesOnlyRetries,
  includesOnlySuspenseyCommitEligibleLanes,
  includesOnlyTransitions,
  includesOnlyViewTransitionEligibleLanes,
  includesRetryLane,
  includesSomeLane,
  includesSyncLane,
  includesTransitionLane,
  injectInternals,
  injectProfilingHooks,
  intersectLanes,
  isBlockingLane,
  isDevToolsPresent,
  isGestureRender,
  isHigherEventPriority,
  isSubsetOfLanes,
  isTransitionLane,
  isValidContainer,
  lanesToEventPriority,
  lowerEventPriority,
  markCommitStarted,
  markCommitStopped,
  markComponentErrored,
  markComponentLayoutEffectMountStarted,
  markComponentLayoutEffectMountStopped,
  markComponentLayoutEffectUnmountStarted,
  markComponentLayoutEffectUnmountStopped,
  markComponentPassiveEffectMountStarted,
  markComponentPassiveEffectMountStopped,
  markComponentPassiveEffectUnmountStarted,
  markComponentPassiveEffectUnmountStopped,
  markComponentRenderStarted,
  markComponentRenderStopped,
  markComponentSuspended,
  markForceUpdateScheduled,
  markHiddenUpdate,
  markLayoutEffectsStarted,
  markLayoutEffectsStopped,
  markPassiveEffectsStarted,
  markPassiveEffectsStopped,
  markRenderScheduled,
  markRenderStarted,
  markRenderStopped,
  markRenderYielded,
  markRootEntangled,
  markRootFinished,
  markRootPinged,
  markRootSuspended,
  markRootUpdated,
  markStarvedLanesAsExpired,
  markStateUpdateScheduled,
  mergeLanes,
  movePendingFibersToMemoized,
  now,
  onCommitRoot,
  onCommitUnmount,
  onPostCommitRoot,
  pickArbitraryLane,
  removeLanes,
  requestPaint,
  scheduleCallback,
  scheduler_exports,
  setIsStrictModeForDevtools,
  shouldYield,
  unstable_scheduleCallback,
  upgradePendingLanesToSync
} from "./wspolne-34DNA5G6.js";
import {
  ReactVersion_default,
  noop
} from "./wspolne-IAOYXTCO.js";
import {
  ASYNC_ITERATOR,
  REACT_ACTIVITY_TYPE,
  REACT_CONSUMER_TYPE,
  REACT_CONTEXT_TYPE,
  REACT_ELEMENT_TYPE,
  REACT_FORWARD_REF_TYPE,
  REACT_FRAGMENT_TYPE,
  REACT_LAZY_TYPE,
  REACT_LEGACY_ELEMENT_TYPE,
  REACT_LEGACY_HIDDEN_TYPE,
  REACT_MEMO_CACHE_SENTINEL,
  REACT_MEMO_TYPE,
  REACT_OPTIMISTIC_KEY,
  REACT_PORTAL_TYPE,
  REACT_PROFILER_TYPE,
  REACT_RECOVERABLE_TYPE,
  REACT_SCOPE_TYPE,
  REACT_STRICT_MODE_TYPE,
  REACT_SUSPENSE_LIST_TYPE,
  REACT_SUSPENSE_TYPE,
  REACT_TRACING_MARKER_TYPE,
  REACT_VIEW_TRANSITION_TYPE,
  ReactSharedInternalsClient_default,
  getIteratorFn
} from "./wspolne-K4VFGEN4.js";

// ../facebook/react/packages/react-reconciler/src/ReactFiberTreeReflection.js
function getNearestMountedFiber(fiber) {
  let node = fiber, nearestMounted = fiber, nextNode = node;
  for (; nextNode && !nextNode.alternate; )
    node = nextNode, (node.flags & (Placement | Hydrating)) !== NoFlags && (nearestMounted = node.return), nextNode = node.return;
  for (; node.return; )
    node = node.return;
  return node.tag === 3 ? nearestMounted : null;
}
function getSuspenseInstanceFromFiber(fiber) {
  if (fiber.tag === 13) {
    let suspenseState = fiber.memoizedState;
    if (suspenseState === null) {
      let current3 = fiber.alternate;
      current3 !== null && (suspenseState = current3.memoizedState);
    }
    if (suspenseState !== null)
      return suspenseState.dehydrated;
  }
  return null;
}
function getActivityInstanceFromFiber(fiber) {
  if (fiber.tag === 31) {
    let activityState = fiber.memoizedState;
    if (activityState === null) {
      let current3 = fiber.alternate;
      current3 !== null && (activityState = current3.memoizedState);
    }
    if (activityState !== null)
      return activityState.dehydrated;
  }
  return null;
}
function getContainerFromFiber(fiber) {
  return fiber.tag === 3 ? fiber.stateNode.containerInfo : null;
}
function assertIsMounted(fiber) {
  if (getNearestMountedFiber(fiber) !== fiber)
    throw new Error("Unable to find node on an unmounted component.");
}
function findCurrentFiberUsingSlowPath(fiber) {
  let alternate = fiber.alternate;
  if (!alternate) {
    let nearestMounted = getNearestMountedFiber(fiber);
    if (nearestMounted === null)
      throw new Error("Unable to find node on an unmounted component.");
    return nearestMounted !== fiber ? null : fiber;
  }
  let a = fiber, b = alternate;
  for (; ; ) {
    let parentA = a.return;
    if (parentA === null)
      break;
    let parentB = parentA.alternate;
    if (parentB === null) {
      let nextParent = parentA.return;
      if (nextParent !== null) {
        a = b = nextParent;
        continue;
      }
      break;
    }
    if (parentA.child === parentB.child) {
      let child = parentA.child;
      for (; child; ) {
        if (child === a)
          return assertIsMounted(parentA), fiber;
        if (child === b)
          return assertIsMounted(parentA), alternate;
        child = child.sibling;
      }
      throw new Error("Unable to find node on an unmounted component.");
    }
    if (a.return !== b.return)
      a = parentA, b = parentB;
    else {
      let didFindChild = !1, child = parentA.child;
      for (; child; ) {
        if (child === a) {
          didFindChild = !0, a = parentA, b = parentB;
          break;
        }
        if (child === b) {
          didFindChild = !0, b = parentA, a = parentB;
          break;
        }
        child = child.sibling;
      }
      if (!didFindChild) {
        for (child = parentB.child; child; ) {
          if (child === a) {
            didFindChild = !0, a = parentB, b = parentA;
            break;
          }
          if (child === b) {
            didFindChild = !0, b = parentB, a = parentA;
            break;
          }
          child = child.sibling;
        }
        if (!didFindChild)
          throw new Error(
            "Child was not found in either parent set. This indicates a bug in React related to the return pointer. Please file an issue."
          );
      }
    }
    if (a.alternate !== b)
      throw new Error(
        "Return fibers should always be each others' alternates. This error is likely caused by a bug in React. Please file an issue."
      );
  }
  if (a.tag !== 3)
    throw new Error("Unable to find node on an unmounted component.");
  return a.stateNode.current === a ? fiber : alternate;
}
function findCurrentHostFiber(parent) {
  let currentParent = findCurrentFiberUsingSlowPath(parent);
  return currentParent !== null ? findCurrentHostFiberImpl(currentParent) : null;
}
function findCurrentHostFiberImpl(node) {
  let tag = node.tag;
  if (tag === 5 || tag === 26 || tag === 27 || tag === 6)
    return node;
  let child = node.child;
  for (; child !== null; ) {
    let match = findCurrentHostFiberImpl(child);
    if (match !== null)
      return match;
    child = child.sibling;
  }
  return null;
}
function isFiberSuspenseAndTimedOut(fiber) {
  let memoizedState = fiber.memoizedState;
  return fiber.tag === 13 && memoizedState !== null && memoizedState.dehydrated === null;
}
function doesFiberContain(parentFiber, childFiber) {
  let node = childFiber, parentFiberAlternate = parentFiber.alternate;
  for (; node !== null; ) {
    if (node === parentFiber || node === parentFiberAlternate)
      return !0;
    node = node.return;
  }
  return !1;
}
function traverseFragmentInstancesAndTextInstances(fragmentFiber, fn, a, b, c) {
  traverseVisibleInstancesAndTextInstances(
    fragmentFiber.child,
    !1,
    fn,
    a,
    b,
    c
  );
}
function traverseFragmentInstancesAndTextInstancesDeeply(fragmentFiber, fn, a, b, c) {
  traverseVisibleInstancesAndTextInstances(
    fragmentFiber.child,
    !0,
    fn,
    a,
    b,
    c
  );
}
function traverseVisibleInstancesAndTextInstances(child, searchWithinHosts, fn, a, b, c) {
  for (; child !== null; ) {
    if ((child.tag === 5 || child.tag === 27 || child.tag === 6) && fn(child, a, b, c))
      return !0;
    if (!(child.tag === 22 && child.memoizedState !== null)) {
      if ((searchWithinHosts || child.tag !== 5 && child.tag !== 27) && traverseVisibleInstancesAndTextInstances(
        child.child,
        searchWithinHosts,
        fn,
        a,
        b,
        c
      ))
        return !0;
    }
    child = child.sibling;
  }
  return !1;
}
function getFragmentParentInstanceOrContainerFiber(fiber) {
  let parent = fiber.return;
  for (; parent !== null; ) {
    if (parent.tag === 3 || parent.tag === 5 || parent.tag === 27)
      return parent;
    parent = parent.return;
  }
  return null;
}
function fiberIsPortaledIntoHost(fiber) {
  let foundPortalParent = !1, parent = fiber.return;
  for (; parent !== null && (parent.tag === 4 && (foundPortalParent = !0), !(parent.tag === 3 || parent.tag === 5 || parent.tag === 27)); )
    parent = parent.return;
  return foundPortalParent;
}
function getFragmentPortalContainerInfo(fiber) {
  let parent = fiber.return;
  for (; parent !== null; ) {
    if (parent.tag === 4)
      return parent.stateNode.containerInfo;
    if (parent.tag === 3 || parent.tag === 5 || parent.tag === 27)
      break;
    parent = parent.return;
  }
  return null;
}
function getFragmentInstanceOrTextInstanceSiblings(fiber) {
  let result = [null, null], parentHostFiber = getFragmentParentInstanceOrContainerFiber(fiber);
  return parentHostFiber === null || findFragmentInstanceOrTextInstanceSiblings(
    result,
    fiber,
    parentHostFiber.child,
    { foundSelf: !1 }
  ), result;
}
function findFragmentInstanceOrTextInstanceSiblings(result, self, child, state) {
  for (; child !== null; ) {
    if (child === self) {
      state.foundSelf = !0, child = child.sibling;
      continue;
    }
    if (child.tag === 5 || child.tag === 27 || child.tag === 6) {
      if (state.foundSelf)
        return result[1] = child, !0;
      result[0] = child;
    } else if (!(child.tag === 22 && child.memoizedState !== null)) {
      if (findFragmentInstanceOrTextInstanceSiblings(
        result,
        self,
        child.child,
        state
      ))
        return !0;
    }
    child = child.sibling;
  }
  return !1;
}
function getInstanceFromHostFiber(fiber) {
  switch (fiber.tag) {
    case 5:
    case 27:
    case 6:
      return fiber.stateNode;
    case 3:
      return fiber.stateNode.containerInfo;
    default:
      throw new Error("Expected to find a host node. This is a bug in React.");
  }
}
var searchTarget = null, searchBoundary = null;
function pushSearchTarget(target) {
  searchTarget = target;
}
function popSearchTarget() {
  return searchTarget;
}
function pushSearchBoundary(value) {
  searchBoundary = value;
}
function popSearchBoundary() {
  return searchBoundary;
}
function isFiberContainedByFragment(fiber, fragmentFiber) {
  let current3 = fiber;
  for (; current3 !== null; ) {
    if (current3.tag === 7 && (current3 === fragmentFiber || current3.alternate === fragmentFiber))
      return !0;
    current3 = current3.return;
  }
  return !1;
}
function isFragmentContainedByFiber(fragmentFiber, otherFiber) {
  let current3 = fragmentFiber, fiberHostParent = getFragmentParentInstanceOrContainerFiber(fragmentFiber);
  for (; current3 !== null; ) {
    if ((current3.tag === 5 || current3.tag === 3 || current3.tag === 27) && (current3 === fiberHostParent || current3.alternate === fiberHostParent))
      return !0;
    current3 = current3.return;
  }
  return !1;
}
function isFiberPreceding(fiber, otherFiber) {
  let commonAncestor = getLowestCommonAncestor(
    fiber,
    otherFiber,
    getParentForFragmentAncestors
  );
  if (commonAncestor === null)
    return !1;
  traverseVisibleInstancesAndTextInstances(
    commonAncestor,
    !0,
    isFiberPrecedingCheck,
    otherFiber,
    fiber
  );
  let target = popSearchTarget();
  return pushSearchTarget(null), target !== null;
}
function isFiberPrecedingCheck(child, target, boundary) {
  return child === boundary ? !0 : child === target ? (pushSearchTarget(child), !0) : !1;
}
function isFiberFollowing(fiber, otherFiber) {
  let commonAncestor = getLowestCommonAncestor(
    fiber,
    otherFiber,
    getParentForFragmentAncestors
  );
  if (commonAncestor === null)
    return !1;
  traverseVisibleInstancesAndTextInstances(
    commonAncestor,
    !0,
    isFiberFollowingCheck,
    otherFiber,
    fiber
  );
  let target = popSearchTarget();
  return pushSearchTarget(null), pushSearchBoundary(null), target !== null;
}
function isFiberFollowingCheck(child, target, boundary) {
  return child === boundary ? (pushSearchBoundary(child), !1) : child === target ? (popSearchBoundary() !== null && pushSearchTarget(child), !0) : !1;
}
function getParentForFragmentAncestors(inst) {
  if (inst === null)
    return null;
  do
    inst = inst === null ? null : inst.return;
  while (inst && inst.tag !== 5 && inst.tag !== 27 && inst.tag !== 3);
  return inst || null;
}
function getLowestCommonAncestor(instA, instB, getParent2) {
  let nodeA = instA, nodeB = instB, depthA = 0;
  for (let tempA = nodeA; tempA; tempA = getParent2(tempA))
    depthA++;
  let depthB = 0;
  for (let tempB = nodeB; tempB; tempB = getParent2(tempB))
    depthB++;
  for (; depthA - depthB > 0; )
    nodeA = getParent2(nodeA), depthA--;
  for (; depthB - depthA > 0; )
    nodeB = getParent2(nodeB), depthB--;
  let depth = depthA;
  for (; depth--; ) {
    if (nodeA === nodeB || nodeB !== null && nodeA === nodeB.alternate)
      return nodeA;
    nodeA = getParent2(nodeA), nodeB = getParent2(nodeB);
  }
  return null;
}

// ../facebook/react/packages/shared/ReactInstanceMap.js
function get(key) {
  return key._reactInternals;
}
function set(key, value) {
  key._reactInternals = value;
}

// ../facebook/react/packages/react-reconciler/src/getComponentNameFromFiber.js
function getWrappedName(outerType, innerType, wrapperName) {
  let functionName = innerType.displayName || innerType.name || "";
  return outerType.displayName || (functionName !== "" ? `${wrapperName}(${functionName})` : wrapperName);
}
function getContextName(type) {
  return type.displayName || "Context";
}
function getComponentNameFromFiber(fiber) {
  let { tag, type } = fiber;
  switch (tag) {
    case 31:
      return "Activity";
    case 24:
      return "Cache";
    case 9:
      return getContextName(type._context) + ".Consumer";
    case 10:
      return getContextName(type);
    case 18:
      return "DehydratedFragment";
    case 11:
      return getWrappedName(type, type.render, "ForwardRef");
    case 7:
      return "Fragment";
    case 26:
    case 27:
    case 5:
      return type;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return getComponentNameFromType(type);
    case 8:
      return type === REACT_STRICT_MODE_TYPE ? "StrictMode" : "Mode";
    case 22:
      return fiber.return !== null ? getComponentNameFromFiber(fiber.return) : null;
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 30:
      if (!0)
        return "ViewTransition";
    // The display name for these tags come from the user-provided type:
    // Fallthrough
    case 17:
    case 28:
      if (!0)
        break;
    // Fallthrough
    case 1:
    case 0:
    case 14:
    case 15:
      if (typeof type == "function")
        return type.displayName || type.name || null;
      if (typeof type == "string")
        return type;
      break;
    case 23:
      if (!1)
        return "LegacyHidden";
      break;
    case 29:
      return null;
  }
  return null;
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMSrcObject.js
function setSrcObject(domElement, tag, value) {
  let url = URL.createObjectURL(value), loadEvent = tag === "img" ? "load" : "loadstart", cleanUp = () => {
    URL.revokeObjectURL(url), domElement.removeEventListener(loadEvent, cleanUp), domElement.removeEventListener("error", cleanUp);
  };
  domElement.addEventListener(loadEvent, cleanUp), domElement.addEventListener("error", cleanUp), domElement.setAttribute("src", url);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberStack.js
var valueStack = [];
var index = -1;
function createCursor(defaultValue) {
  return {
    current: defaultValue
  };
}
function pop(cursor, fiber) {
  index < 0 || (cursor.current = valueStack[index], valueStack[index] = null, index--);
}
function push(cursor, value, fiber) {
  index++, valueStack[index] = cursor.current, cursor.current = value;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberHostContext.js
var contextStackCursor = createCursor(null), contextFiberStackCursor = createCursor(null), rootInstanceStackCursor = createCursor(null), hostTransitionProviderCursor = createCursor(null);
function getCurrentRootHostContainer() {
  return rootInstanceStackCursor.current;
}
function getRootHostContainer() {
  return rootInstanceStackCursor.current;
}
function getHostTransitionProvider() {
  return hostTransitionProviderCursor.current;
}
function pushHostContainer(fiber, nextRootInstance) {
  push(rootInstanceStackCursor, nextRootInstance, fiber), push(contextFiberStackCursor, fiber, fiber), push(contextStackCursor, null, fiber);
  let nextRootContext = getRootHostContext(nextRootInstance);
  pop(contextStackCursor, fiber), push(contextStackCursor, nextRootContext, fiber);
}
function popHostContainer(fiber) {
  pop(contextStackCursor, fiber), pop(contextFiberStackCursor, fiber), pop(rootInstanceStackCursor, fiber);
}
function getHostContext() {
  return contextStackCursor.current;
}
function pushHostContext(fiber) {
  let stateHook = fiber.memoizedState;
  if (stateHook !== null) {
    let transitionStatus = stateHook.memoizedState;
    isPrimaryRenderer ? HostTransitionContext._currentValue = transitionStatus : HostTransitionContext._currentValue2 = transitionStatus, push(hostTransitionProviderCursor, fiber, fiber);
  }
  let context = contextStackCursor.current, nextContext = getChildHostContext(context, fiber.type);
  context !== nextContext && (push(contextFiberStackCursor, fiber, fiber), push(contextStackCursor, nextContext, fiber));
}
function popHostContext(fiber) {
  contextFiberStackCursor.current === fiber && (pop(contextStackCursor, fiber), pop(contextFiberStackCursor, fiber)), hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor, fiber), isPrimaryRenderer ? HostTransitionContext._currentValue = NotPendingTransition : HostTransitionContext._currentValue2 = NotPendingTransition);
}

// ../facebook/react/packages/shared/ConsolePatchingDev.js
function disabledLog() {
}
disabledLog.__reactDisabledLog = !0;

// ../facebook/react/packages/shared/DefaultPrepareStackTrace.js
var DefaultPrepareStackTrace_default = void 0;

// ../facebook/react/packages/shared/ReactComponentStackFrame.js
var prefix, suffix;
function describeBuiltInComponentFrame(name) {
  if (prefix === void 0)
    try {
      throw Error();
    } catch (x) {
      let match = x.stack.trim().match(/\n( *(at )?)/);
      prefix = match && match[1] || "", suffix = x.stack.indexOf(`
    at`) > -1 ? (
        // V8
        " (<anonymous>)"
      ) : (
        // JSC/Spidermonkey
        x.stack.indexOf("@") > -1 ? "@unknown:0:0" : (
          // Other
          ""
        )
      );
    }
  return `
` + prefix + name + suffix;
}
var reentry = !1;
function describeNativeComponentFrame(fn, construct) {
  if (!fn || reentry)
    return "";
  reentry = !0;
  let previousPrepareStackTrace = Error.prepareStackTrace;
  Error.prepareStackTrace = DefaultPrepareStackTrace_default;
  let previousDispatcher2 = null;
  try {
    let RunInRootFrame = {
      DetermineComponentFrameRoot() {
        let control;
        try {
          if (construct) {
            let Fake = function() {
              throw Error();
            };
            if (Object.defineProperty(Fake.prototype, "props", {
              set: function() {
                throw Error();
              }
            }), typeof Reflect == "object" && Reflect.construct) {
              try {
                Reflect.construct(Fake, []);
              } catch (x) {
                control = x;
              }
              Reflect.construct(fn, [], Fake);
            } else {
              try {
                Fake.call();
              } catch (x) {
                control = x;
              }
              let prototypeModified = !1, prevProps;
              try {
                prevProps = Object.getOwnPropertyDescriptor(
                  fn.prototype,
                  "props"
                ), Object.defineProperty(fn.prototype, "props", {
                  configurable: !0,
                  set() {
                    throw Error();
                  }
                }), prototypeModified = !0, new fn();
              } finally {
                prototypeModified && (prevProps !== void 0 ? Object.defineProperty(fn.prototype, "props", prevProps) : delete fn.prototype.props);
              }
            }
          } else {
            try {
              throw Error();
            } catch (x) {
              control = x;
            }
            let maybePromise = fn();
            maybePromise && typeof maybePromise.catch == "function" && maybePromise.catch(() => {
            });
          }
        } catch (sample) {
          if (sample && control && typeof sample.stack == "string")
            return [sample.stack, control.stack];
        }
        return [null, null];
      }
    };
    RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
    let namePropDescriptor = Object.getOwnPropertyDescriptor(
      RunInRootFrame.DetermineComponentFrameRoot,
      "name"
    );
    namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(
      RunInRootFrame.DetermineComponentFrameRoot,
      // Configurable properties can be updated even if its writable descriptor
      // is set to `false`.
      // $FlowFixMe[cannot-write]
      "name",
      { value: "DetermineComponentFrameRoot" }
    );
    let [sampleStack, controlStack] = RunInRootFrame.DetermineComponentFrameRoot();
    if (sampleStack && controlStack) {
      let sampleLines = sampleStack.split(`
`), controlLines = controlStack.split(`
`), s = 0, c = 0;
      for (; s < sampleLines.length && !sampleLines[s].includes("DetermineComponentFrameRoot"); )
        s++;
      for (; c < controlLines.length && !controlLines[c].includes("DetermineComponentFrameRoot"); )
        c++;
      if (s === sampleLines.length || c === controlLines.length)
        for (s = sampleLines.length - 1, c = controlLines.length - 1; s >= 1 && c >= 0 && sampleLines[s] !== controlLines[c]; )
          c--;
      for (; s >= 1 && c >= 0; s--, c--)
        if (sampleLines[s] !== controlLines[c]) {
          if (s !== 1 || c !== 1)
            do
              if (s--, c--, c < 0 || sampleLines[s] !== controlLines[c]) {
                let frame = `
` + sampleLines[s].replace(" at new ", " at ");
                return fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName)), frame;
              }
            while (s >= 1 && c >= 0);
          break;
        }
    }
  } finally {
    reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
  }
  let name = fn ? fn.displayName || fn.name : "";
  return name ? describeBuiltInComponentFrame(name) : "";
}
function describeClassComponentFrame(ctor) {
  return describeNativeComponentFrame(ctor, !0);
}
function describeFunctionComponentFrame(fn) {
  return describeNativeComponentFrame(fn, !1);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberComponentStack.js
function describeFiber(fiber, childFiber) {
  switch (fiber.tag) {
    case 26:
    case 27:
    case 5:
      return describeBuiltInComponentFrame(fiber.type);
    case 16:
      return describeBuiltInComponentFrame("Lazy");
    case 13:
      return fiber.child !== childFiber && childFiber !== null ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
    case 19:
      return describeBuiltInComponentFrame("SuspenseList");
    case 0:
    case 15:
      return describeFunctionComponentFrame(fiber.type);
    case 11:
      return describeFunctionComponentFrame(fiber.type.render);
    case 1:
      return describeClassComponentFrame(fiber.type);
    case 31:
      return describeBuiltInComponentFrame("Activity");
    case 30:
      if (!0)
        return describeBuiltInComponentFrame("ViewTransition");
    // Fallthrough
    default:
      return "";
  }
}
function getStackByFiberInDevAndProd(workInProgress2) {
  try {
    let info = "", node = workInProgress2, previous = null;
    do
      info += describeFiber(node, previous), previous = node, node = node.return;
    while (node);
    return info;
  } catch (x) {
    return `
Error generating stack: ` + x.message + `
` + x.stack;
  }
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMUpdatePriority.js
function setCurrentUpdatePriority(newPriority, IntentionallyUnusedArgument) {
  ReactDOMSharedInternals_default.p = newPriority;
}
function getCurrentUpdatePriority() {
  return ReactDOMSharedInternals_default.p;
}
function resolveUpdatePriority() {
  let updatePriority = ReactDOMSharedInternals_default.p;
  if (updatePriority !== NoEventPriority)
    return updatePriority;
  let currentEvent = window.event;
  return currentEvent === void 0 ? DefaultEventPriority : getEventPriority(currentEvent.type);
}
function runWithPriority(priority, fn) {
  let previousPriority = getCurrentUpdatePriority();
  try {
    return setCurrentUpdatePriority(priority), fn();
  } finally {
    setCurrentUpdatePriority(previousPriority);
  }
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMComponentTree.js
var randomKey = Math.random().toString(36).slice(2), internalInstanceKey = "__reactFiber$" + randomKey, internalPropsKey = "__reactProps$" + randomKey, internalContainerInstanceKey = "__reactContainer$" + randomKey, internalEventHandlersKey = "__reactEvents$" + randomKey, internalEventHandlerListenersKey = "__reactListeners$" + randomKey, internalEventHandlesSetKey = "__reactHandles$" + randomKey, internalRootNodeResourcesKey = "__reactResources$" + randomKey, internalHoistableMarker = "__reactMarker$" + randomKey, internalScrollTimer = "__reactScroll$" + randomKey, internalLoadPendingKey = "__reactLoad$" + randomKey, PossiblyWeakMap = typeof WeakMap == "function" ? WeakMap : Map, internalInstanceMap = new PossiblyWeakMap(), internalPropsMap = new PossiblyWeakMap();
function detachDeletedInstance(node) {
  if (!1) {
    internalInstanceMap.delete(node), internalPropsMap.delete(node), delete node[internalEventHandlerListenersKey], delete node[internalEventHandlesSetKey], delete node[internalRootNodeResourcesKey];
    return;
  }
  delete node[internalInstanceKey], delete node[internalPropsKey], delete node[internalEventHandlerListenersKey], delete node[internalEventHandlesSetKey];
}
function precacheFiberNode(hostInst, node) {
  if (!1) {
    internalInstanceMap.set(node, hostInst);
    return;
  }
  node[internalInstanceKey] = hostInst;
}
function markContainerAsRoot(hostRoot, node) {
  node[internalContainerInstanceKey] = hostRoot;
}
function unmarkContainerAsRoot(node) {
  node[internalContainerInstanceKey] = null;
}
function isContainerMarkedAsRoot(node) {
  return !!node[internalContainerInstanceKey];
}
function getClosestInstanceFromNode(targetNode) {
  let targetInst;
  if (targetInst = targetNode[internalInstanceKey], targetInst)
    return targetInst;
  let parentNode = targetNode.parentNode;
  for (; parentNode; ) {
    if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey], targetInst) {
      let alternate = targetInst.alternate;
      if (targetInst.child !== null || alternate !== null && alternate.child !== null) {
        let hydrationInstance = getParentHydrationBoundary(targetNode);
        for (; hydrationInstance !== null; ) {
          let targetFiber = /* $FlowFixMe[prop-missing] */ hydrationInstance[internalInstanceKey];
          if (targetFiber)
            return targetFiber;
          hydrationInstance = getParentHydrationBoundary(hydrationInstance);
        }
      }
      return targetInst;
    }
    targetNode = parentNode, parentNode = targetNode.parentNode;
  }
  return null;
}
function getInstanceFromNode(node) {
  let inst;
  if (inst = node[internalInstanceKey] || node[internalContainerInstanceKey], inst) {
    let tag = inst.tag;
    return tag === 5 || tag === 6 || tag === 13 || tag === 31 || tag === 26 || tag === 27 || tag === 3 ? inst : null;
  }
  return null;
}
function getNodeFromInstance(inst) {
  let tag = inst.tag;
  if (tag === 5 || tag === 26 || tag === 27 || tag === 6)
    return inst.stateNode;
  throw new Error("getNodeFromInstance: Invalid argument.");
}
function getFiberCurrentPropsFromNode(node) {
  return node[internalPropsKey] || null;
}
function updateFiberProps(node, props) {
  if (!1) {
    internalPropsMap.set(node, props);
    return;
  }
  node[internalPropsKey] = props;
}
function getEventListenerSet(node) {
  let elementListenerSet = node[internalEventHandlersKey];
  return elementListenerSet === void 0 && (elementListenerSet = node[internalEventHandlersKey] = /* @__PURE__ */ new Set()), elementListenerSet;
}
function getFiberFromScopeInstance(scope) {
  return null;
}
function getEventHandlerListeners(scope) {
  return scope[internalEventHandlerListenersKey] || null;
}
function getResourcesFromRoot(root2) {
  let resources = root2[internalRootNodeResourcesKey];
  return resources || (resources = root2[internalRootNodeResourcesKey] = {
    hoistableStyles: /* @__PURE__ */ new Map(),
    hoistableScripts: /* @__PURE__ */ new Map()
  }), resources;
}
function isMarkedHoistable(node) {
  return !!node[internalHoistableMarker];
}
function markNodeAsHoistable(node) {
  node[internalHoistableMarker] = !0;
}
function getScrollEndTimer(node) {
  return node[internalScrollTimer];
}
function setScrollEndTimer(node, timer) {
  node[internalScrollTimer] = timer;
}
function clearScrollEndTimer(node) {
  node[internalScrollTimer] = void 0;
}
function markNodeAsPendingLoad(node) {
  node[internalLoadPendingKey] = !0;
}
function clearPendingLoadOnNode(node) {
  node[internalLoadPendingKey] = void 0;
}
function isNodePendingLoad(node) {
  return node[internalLoadPendingKey] === !0;
}
function isOwnedInstance(node) {
  return !!(node[internalHoistableMarker] || node[internalInstanceKey]);
}

// ../facebook/react/packages/shared/ReactDOMFragmentRefShared.js
function compareDocumentPositionForEmptyFragment(fragmentFiber, parentHostInstance, otherNode, getPublicInstance2) {
  let result, parentResult = parentHostInstance.compareDocumentPosition(otherNode);
  if (result = parentResult, parentHostInstance === otherNode)
    result = Node.DOCUMENT_POSITION_CONTAINS;
  else if (parentResult & Node.DOCUMENT_POSITION_CONTAINED_BY) {
    let [, nextSiblingFiber] = getFragmentInstanceOrTextInstanceSiblings(fragmentFiber);
    if (nextSiblingFiber === null)
      result = Node.DOCUMENT_POSITION_PRECEDING;
    else {
      let nextSiblingResult = (
        // $FlowFixMe[incompatible-use] Fabric PublicInstance is opaque
        // $FlowFixMe[prop-missing]
        getPublicInstance2(nextSiblingFiber).compareDocumentPosition(otherNode)
      );
      nextSiblingResult === 0 || nextSiblingResult & Node.DOCUMENT_POSITION_FOLLOWING ? result = Node.DOCUMENT_POSITION_FOLLOWING : result = Node.DOCUMENT_POSITION_PRECEDING;
    }
  }
  return result |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC, result;
}

// ../facebook/react/packages/react-dom-bindings/src/events/EventRegistry.js
var allNativeEvents = /* @__PURE__ */ new Set();
!1;
var registrationNameDependencies = {};
function registerTwoPhaseEvent(registrationName, dependencies) {
  registerDirectEvent(registrationName, dependencies), registerDirectEvent(registrationName + "Capture", dependencies);
}
function registerDirectEvent(registrationName, dependencies) {
  registrationNameDependencies[registrationName] = dependencies;
  for (let i = 0; i < dependencies.length; i++)
    allNativeEvents.add(dependencies[i]);
}

// ../facebook/react/packages/react-dom-bindings/src/shared/isAttributeNameSafe.js
var ATTRIBUTE_NAME_START_CHAR = ":A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD", ATTRIBUTE_NAME_CHAR = ATTRIBUTE_NAME_START_CHAR + "\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040", VALID_ATTRIBUTE_NAME_REGEX = new RegExp(
  "^[" + ATTRIBUTE_NAME_START_CHAR + "][" + ATTRIBUTE_NAME_CHAR + "]*$"
), illegalAttributeNameCache = {}, validatedAttributeNameCache = {};
function isAttributeNameSafe(attributeName) {
  return hasOwnProperty_default.call(validatedAttributeNameCache, attributeName) ? !0 : hasOwnProperty_default.call(illegalAttributeNameCache, attributeName) ? !1 : VALID_ATTRIBUTE_NAME_REGEX.test(attributeName) ? (validatedAttributeNameCache[attributeName] = !0, !0) : (illegalAttributeNameCache[attributeName] = !0, !1);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberMutationTracking.js
var rootMutationContext = !1, viewTransitionMutationContext = !1;
function pushRootMutationContext() {
  !1, viewTransitionMutationContext = !1;
}
function pushMutationContext() {
  if (!!0)
    return !1;
  let prev = viewTransitionMutationContext;
  return viewTransitionMutationContext = !1, prev;
}
function popMutationContext(prev) {
  viewTransitionMutationContext && (rootMutationContext = !0), viewTransitionMutationContext = prev;
}
function trackHostMutation() {
  viewTransitionMutationContext = !0;
}

// ../facebook/react/packages/react-dom-bindings/src/client/DOMPropertyOperations.js
function setValueForAttribute(node, name, value) {
  if (isAttributeNameSafe(name)) {
    if (value === null) {
      node.removeAttribute(name);
      return;
    }
    switch (typeof value) {
      case "undefined":
      case "function":
      case "symbol":
        node.removeAttribute(name);
        return;
      case "boolean": {
        let prefix2 = name.toLowerCase().slice(0, 5);
        if (prefix2 !== "data-" && prefix2 !== "aria-") {
          node.removeAttribute(name);
          return;
        }
      }
    }
    node.setAttribute(
      name,
      value
    );
  }
}
function setValueForKnownAttribute(node, name, value) {
  if (value === null) {
    node.removeAttribute(name);
    return;
  }
  switch (typeof value) {
    case "undefined":
    case "function":
    case "symbol":
    case "boolean": {
      node.removeAttribute(name);
      return;
    }
  }
  node.setAttribute(
    name,
    value
  );
}
function setValueForNamespacedAttribute(node, namespace, name, value) {
  if (value === null) {
    node.removeAttribute(name);
    return;
  }
  switch (typeof value) {
    case "undefined":
    case "function":
    case "symbol":
    case "boolean": {
      node.removeAttribute(name);
      return;
    }
  }
  node.setAttributeNS(
    namespace,
    name,
    value
  );
}
function setValueForPropertyOnCustomComponent(node, name, value) {
  if (name[0] === "o" && name[1] === "n") {
    let useCapture = name.endsWith("Capture"), eventName = name.slice(2, useCapture ? name.length - 7 : void 0), prevProps = getFiberCurrentPropsFromNode(node), prevValue = prevProps != null ? prevProps[name] : null;
    if (typeof prevValue == "function" && node.removeEventListener(eventName, prevValue, useCapture), typeof value == "function") {
      typeof prevValue != "function" && prevValue !== null && (name in node ? node[name] = null : node.hasAttribute(name) && node.removeAttribute(name)), node.addEventListener(eventName, value, useCapture);
      return;
    }
  }
  if (trackHostMutation(), name in node) {
    node[name] = value;
    return;
  }
  if (value === !0) {
    node.setAttribute(name, "");
    return;
  }
  setValueForAttribute(node, name, value);
}

// ../facebook/react/packages/react-dom-bindings/src/client/ToStringValue.js
function toString(value) {
  return "" + value;
}
function getToStringValue(value) {
  switch (typeof value) {
    case "bigint":
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return value;
    case "object":
      return value;
    default:
      return "";
  }
}

// ../facebook/react/packages/react-dom-bindings/src/client/inputValueTracking.js
function isCheckable(elem) {
  let type = elem.type, nodeName = elem.nodeName;
  return nodeName && nodeName.toLowerCase() === "input" && (type === "checkbox" || type === "radio");
}
function getTracker(node) {
  return node._valueTracker;
}
function detachTracker(node) {
  node._valueTracker = null;
}
function getValueFromNode(node) {
  let value = "";
  return node && (isCheckable(node) ? value = node.checked ? "true" : "false" : value = node.value), value;
}
function trackValueOnNode(node, valueField, currentValue) {
  let descriptor = Object.getOwnPropertyDescriptor(
    node.constructor.prototype,
    valueField
  );
  if (node.hasOwnProperty(valueField) || typeof descriptor > "u" || typeof descriptor.get != "function" || typeof descriptor.set != "function")
    return;
  let { get: get2, set: set2 } = descriptor;
  return Object.defineProperty(node, valueField, {
    configurable: !0,
    // $FlowFixMe[missing-this-annot]
    get: function() {
      return get2.call(this);
    },
    // $FlowFixMe[missing-local-annot]
    // $FlowFixMe[missing-this-annot]
    set: function(value) {
      currentValue = "" + value, set2.call(this, value);
    }
  }), Object.defineProperty(node, valueField, {
    enumerable: descriptor.enumerable
  }), {
    getValue() {
      return currentValue;
    },
    setValue(value) {
      currentValue = "" + value;
    },
    stopTracking() {
      detachTracker(node), delete node[valueField];
    }
  };
}
function track(node) {
  if (getTracker(node))
    return;
  let valueField = isCheckable(node) ? "checked" : "value", initialValue = "" + node[valueField];
  node._valueTracker = trackValueOnNode(node, valueField, initialValue);
}
function trackHydrated(node, initialValue, initialChecked) {
  if (getTracker(node))
    return !1;
  let valueField, expectedValue;
  isCheckable(node) ? (valueField = "checked", expectedValue = "" + initialChecked) : (valueField = "value", expectedValue = initialValue);
  let currentValue = (
    // eslint-disable-next-line react-internal/safe-string-coercion
    "" + // $FlowFixMe[prop-missing]
    node[valueField]
  );
  return node._valueTracker = trackValueOnNode(node, valueField, expectedValue), currentValue !== expectedValue;
}
function updateValueIfChanged(node) {
  if (!node)
    return !1;
  let tracker = getTracker(node);
  if (!tracker)
    return !0;
  let lastValue = tracker.getValue(), nextValue = getValueFromNode(node);
  return nextValue !== lastValue ? (tracker.setValue(nextValue), !0) : !1;
}

// ../facebook/react/packages/react-dom-bindings/src/client/escapeSelectorAttributeValueInsideDoubleQuotes.js
var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n\"\\]/g;
function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
  return value.replace(
    escapeSelectorAttributeValueInsideDoubleQuotesRegex,
    (ch) => "\\" + ch.charCodeAt(0).toString(16) + " "
  );
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMInput.js
function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
  let node = element;
  node.name = "", type != null && typeof type != "function" && typeof type != "symbol" && typeof type != "boolean" ? node.type = type : node.removeAttribute("type"), value != null ? type === "number" ? (
    // "" == 0, so a cleared field wouldn't otherwise be restored to 0.
    // $FlowFixMe[incompatible-type]
    // $FlowFixMe[invalid-compare]
    (value === 0 && node.value === "" || // We explicitly want to coerce to number here if possible, so that
    // other spellings of the same number (e.g. "0.0" mid-edit) aren't
    // clobbered while the user types.
    // eslint-disable-next-line
    node.value != value) && (node.value = toString(getToStringValue(value)))
  ) : node.value !== toString(getToStringValue(value)) && (node.value = toString(getToStringValue(value))) : (type === "submit" || type === "reset") && node.removeAttribute("value"), value != null ? type === "number" && // We explicitly want to coerce to number here if possible.
  // eslint-disable-next-line
  node.value == value ? setDefaultValue(node, getToStringValue(node.value)) : setDefaultValue(node, getToStringValue(value)) : defaultValue != null ? setDefaultValue(node, getToStringValue(defaultValue)) : lastDefaultValue != null && node.removeAttribute("value"), checked == null && defaultChecked != null && (node.defaultChecked = !!defaultChecked), checked != null && (node.checked = checked && typeof checked != "function" && typeof checked != "symbol"), name != null && typeof name != "function" && typeof name != "symbol" && typeof name != "boolean" ? node.name = toString(getToStringValue(name)) : node.removeAttribute("name");
}
function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating2) {
  let node = element;
  if (type != null && typeof type != "function" && typeof type != "symbol" && typeof type != "boolean" && (node.type = type), value != null || defaultValue != null) {
    let isButton = type === "submit" || type === "reset";
    if (isButton && value == null) {
      track(element);
      return;
    }
    let defaultValueStr = defaultValue != null ? toString(getToStringValue(defaultValue)) : "", initialValue = value != null ? toString(getToStringValue(value)) : defaultValueStr;
    (!isHydrating2 || !1) && (initialValue !== node.value && (node.value = initialValue)), node.defaultValue = initialValue;
  }
  let checkedOrDefault = checked ?? defaultChecked, initialChecked = typeof checkedOrDefault != "function" && typeof checkedOrDefault != "symbol" && !!checkedOrDefault;
  isHydrating2 && !!1 ? node.checked = node.checked : node.checked = !!initialChecked, node.defaultChecked = !node.defaultChecked, node.defaultChecked = !!initialChecked, name != null && typeof name != "function" && typeof name != "symbol" && typeof name != "boolean" && (node.name = name), track(element);
}
function hydrateInput(element, value, defaultValue, checked, defaultChecked) {
  let node = element, defaultValueStr = defaultValue != null ? toString(getToStringValue(defaultValue)) : "", initialValue = value != null ? toString(getToStringValue(value)) : defaultValueStr, checkedOrDefault = checked ?? defaultChecked, initialChecked = typeof checkedOrDefault != "function" && typeof checkedOrDefault != "symbol" && !!checkedOrDefault;
  node.checked = node.checked, trackHydrated(node, initialValue, initialChecked) && (node.type !== "radio" || node.checked) && queueChangeEvent(node);
}
function restoreControlledInputState(element, props) {
  let rootNode = element;
  updateInput(
    rootNode,
    props.value,
    props.defaultValue,
    props.defaultValue,
    props.checked,
    props.defaultChecked,
    props.type,
    props.name
  );
  let name = props.name;
  if (props.type === "radio" && name != null) {
    let queryRoot = rootNode;
    for (; queryRoot.parentNode; )
      queryRoot = queryRoot.parentNode;
    let group = queryRoot.querySelectorAll(
      'input[name="' + escapeSelectorAttributeValueInsideDoubleQuotes("" + name) + '"][type="radio"]'
    );
    for (let i = 0; i < group.length; i++) {
      let otherNode = group[i];
      if (otherNode === rootNode || otherNode.form !== rootNode.form)
        continue;
      let otherProps = getFiberCurrentPropsFromNode(otherNode);
      if (!otherProps)
        throw new Error(
          "ReactDOMInput: Mixing React and non-React radio inputs with the same `name` is not supported."
        );
      updateInput(
        otherNode,
        otherProps.value,
        otherProps.defaultValue,
        otherProps.defaultValue,
        otherProps.checked,
        otherProps.defaultChecked,
        otherProps.type,
        otherProps.name
      );
    }
    for (let i = 0; i < group.length; i++) {
      let otherNode = group[i];
      otherNode.form === rootNode.form && updateValueIfChanged(otherNode);
    }
  }
}
function setDefaultValue(node, value) {
  node.defaultValue !== toString(value) && (node.defaultValue = toString(value));
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMSelect.js
function updateOptions(node, multiple, propValue, setDefaultSelected) {
  let options = node.options;
  if (multiple) {
    let selectedValues = propValue, selectedValue = {};
    for (let i = 0; i < selectedValues.length; i++)
      selectedValue["$" + selectedValues[i]] = !0;
    for (let i = 0; i < options.length; i++) {
      let selected = selectedValue.hasOwnProperty("$" + options[i].value);
      options[i].selected !== selected && (options[i].selected = selected), selected && setDefaultSelected && (options[i].defaultSelected = !0);
    }
  } else {
    let selectedValue = toString(getToStringValue(propValue)), defaultSelected = null;
    for (let i = 0; i < options.length; i++) {
      if (options[i].value === selectedValue) {
        options[i].selected = !0, setDefaultSelected && (options[i].defaultSelected = !0);
        return;
      }
      defaultSelected === null && !options[i].disabled && (defaultSelected = options[i]);
    }
    defaultSelected !== null && (defaultSelected.selected = !0);
  }
}
function initSelect(element, value, defaultValue, multiple) {
  let node = element;
  node.multiple = !!multiple, value != null ? updateOptions(node, !!multiple, value, !1) : defaultValue != null && updateOptions(node, !!multiple, defaultValue, !0);
}
function hydrateSelect(element, value, defaultValue, multiple) {
  let node = element, options = node.options, propValue = value ?? defaultValue, changed = !1;
  if (multiple) {
    let selectedValues = propValue, selectedValue = {};
    if (selectedValues != null)
      for (let i = 0; i < selectedValues.length; i++)
        selectedValue["$" + selectedValues[i]] = !0;
    for (let i = 0; i < options.length; i++) {
      let expectedSelected = selectedValue.hasOwnProperty(
        "$" + options[i].value
      );
      if (options[i].selected !== expectedSelected) {
        changed = !0;
        break;
      }
    }
  } else {
    let selectedValue = propValue == null ? null : toString(getToStringValue(propValue));
    for (let i = 0; i < options.length; i++) {
      selectedValue == null && !options[i].disabled && (selectedValue = options[i].value);
      let expectedSelected = options[i].value === selectedValue;
      if (options[i].selected !== expectedSelected) {
        changed = !0;
        break;
      }
    }
  }
  changed && queueChangeEvent(node);
}
function updateSelect(element, value, defaultValue, multiple, wasMultiple) {
  let node = element;
  value != null ? updateOptions(node, !!multiple, value, !1) : !!wasMultiple != !!multiple && (defaultValue != null ? updateOptions(node, !!multiple, defaultValue, !0) : updateOptions(node, !!multiple, multiple ? [] : "", !1));
}
function restoreControlledSelectState(element, props) {
  let node = element, value = props.value;
  value != null && updateOptions(node, !!props.multiple, value, !1);
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMTextarea.js
function updateTextarea(element, value, defaultValue) {
  let node = element;
  if (value != null) {
    let newValue = toString(getToStringValue(value));
    if (newValue !== node.value && (node.value = newValue), defaultValue == null) {
      node.defaultValue !== newValue && (node.defaultValue = newValue);
      return;
    }
  }
  defaultValue != null ? node.defaultValue = toString(getToStringValue(defaultValue)) : node.defaultValue = "";
}
function initTextarea(element, value, defaultValue, children) {
  let node = element, initialValue = value;
  if (initialValue == null) {
    if (children != null && !!1) {
      if (defaultValue != null)
        throw new Error(
          "If you supply `defaultValue` on a <textarea>, do not pass children."
        );
      if (isArray_default(children)) {
        if (children.length > 1)
          throw new Error("<textarea> can only have at most one child.");
        children = children[0];
      }
      defaultValue = children;
    }
    defaultValue == null && (defaultValue = ""), initialValue = defaultValue;
  }
  let stringValue = getToStringValue(initialValue);
  node.defaultValue = stringValue;
  let textContent = node.textContent;
  textContent === stringValue && textContent !== "" && textContent !== null && (node.value = textContent), track(element);
}
function hydrateTextarea(element, value, defaultValue) {
  let node = element, initialValue = value;
  initialValue == null && (defaultValue == null && (defaultValue = ""), initialValue = defaultValue);
  let stringValue = toString(getToStringValue(initialValue));
  trackHydrated(node, stringValue, !1) && queueChangeEvent(node);
}
function restoreControlledTextareaState(element, props) {
  updateTextarea(element, props.value, props.defaultValue);
}

// ../facebook/react/packages/react-dom-bindings/src/client/setTextContent.js
function setTextContent(node, text) {
  if (text) {
    let firstChild = node.firstChild;
    if (firstChild && firstChild === node.lastChild && firstChild.nodeType === 3) {
      firstChild.nodeValue = text;
      return;
    }
  }
  node.textContent = text;
}
var setTextContent_default = setTextContent;

// ../facebook/react/packages/react-dom-bindings/src/shared/isUnitlessNumber.js
var unitlessNumbers = /* @__PURE__ */ new Set([
  "animationIterationCount",
  "aspectRatio",
  "borderImageOutset",
  "borderImageSlice",
  "borderImageWidth",
  "boxFlex",
  "boxFlexGroup",
  "boxOrdinalGroup",
  "columnCount",
  "columns",
  "flex",
  "flexGrow",
  "flexPositive",
  "flexShrink",
  "flexNegative",
  "flexOrder",
  "gridArea",
  "gridRow",
  "gridRowEnd",
  "gridRowSpan",
  "gridRowStart",
  "gridColumn",
  "gridColumnEnd",
  "gridColumnSpan",
  "gridColumnStart",
  "fontWeight",
  "lineClamp",
  "lineHeight",
  "opacity",
  "order",
  "orphans",
  "scale",
  "tabSize",
  "widows",
  "zIndex",
  "zoom",
  "fillOpacity",
  // SVG-related properties
  "floodOpacity",
  "stopOpacity",
  "strokeDasharray",
  "strokeDashoffset",
  "strokeMiterlimit",
  "strokeOpacity",
  "strokeWidth",
  "MozAnimationIterationCount",
  // Known Prefixed Properties
  "MozBoxFlex",
  // TODO: Remove these since they shouldn't be used in modern code
  "MozBoxFlexGroup",
  "MozLineClamp",
  "msAnimationIterationCount",
  "msFlex",
  "msZoom",
  "msFlexGrow",
  "msFlexNegative",
  "msFlexOrder",
  "msFlexPositive",
  "msFlexShrink",
  "msGridColumn",
  "msGridColumnSpan",
  "msGridRow",
  "msGridRowSpan",
  "WebkitAnimationIterationCount",
  "WebkitBoxFlex",
  "WebKitBoxFlexGroup",
  "WebkitBoxOrdinalGroup",
  "WebkitColumnCount",
  "WebkitColumns",
  "WebkitFlex",
  "WebkitFlexGrow",
  "WebkitFlexPositive",
  "WebkitFlexShrink",
  "WebkitLineClamp"
]);
function isUnitlessNumber_default(name) {
  return unitlessNumbers.has(name);
}

// ../facebook/react/packages/react-dom-bindings/src/client/CSSPropertyOperations.js
function setValueForStyle(style2, styleName, value) {
  let isCustomProperty = styleName.indexOf("--") === 0;
  value == null || typeof value == "boolean" || value === "" ? isCustomProperty ? style2.setProperty(styleName, "") : styleName === "float" ? style2.cssFloat = "" : style2[styleName] = "" : isCustomProperty ? style2.setProperty(styleName, value) : typeof value == "number" && value !== 0 && !isUnitlessNumber_default(styleName) ? style2[styleName] = value + "px" : styleName === "float" ? style2.cssFloat = value : style2[styleName] = ("" + value).trim();
}
function setValueForStyles(node, styles, prevStyles) {
  if (styles != null && typeof styles != "object")
    throw new Error(
      "The `style` prop expects a mapping from style properties to values, not a string. For example, style={{marginRight: spacing + 'em'}} when using JSX."
    );
  let style2 = node.style;
  if (prevStyles != null) {
    for (let styleName in prevStyles)
      prevStyles.hasOwnProperty(styleName) && (styles == null || !styles.hasOwnProperty(styleName)) && (styleName.indexOf("--") === 0 ? style2.setProperty(styleName, "") : styleName === "float" ? style2.cssFloat = "" : style2[styleName] = "", trackHostMutation());
    for (let styleName in styles) {
      let value = styles[styleName];
      styles.hasOwnProperty(styleName) && prevStyles[styleName] !== value && (setValueForStyle(style2, styleName, value), trackHostMutation());
    }
  } else
    for (let styleName in styles)
      if (styles.hasOwnProperty(styleName)) {
        let value = styles[styleName];
        setValueForStyle(style2, styleName, value);
      }
}

// ../facebook/react/packages/react-dom-bindings/src/client/DOMNamespaces.js
var MATH_NAMESPACE = "http://www.w3.org/1998/Math/MathML", SVG_NAMESPACE = "http://www.w3.org/2000/svg";

// ../facebook/react/packages/react-dom-bindings/src/shared/isCustomElement.js
function isCustomElement(tagName, props) {
  if (tagName.indexOf("-") === -1)
    return !1;
  switch (tagName) {
    // These are reserved SVG and MathML elements.
    // We don't mind this list too much because we expect it to never grow.
    // The alternative is to track the namespace in a few places which is convoluted.
    // https://html.spec.whatwg.org/multipage/custom-elements.html#custom-elements-core-concepts
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var isCustomElement_default = isCustomElement;

// ../facebook/react/packages/react-dom-bindings/src/shared/getAttributeAlias.js
var aliases = /* @__PURE__ */ new Map([
  ["acceptCharset", "accept-charset"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
  // HTML and SVG attributes, but the SVG attribute is case sensitive.],
  ["crossOrigin", "crossorigin"],
  // This is a list of all SVG attributes that need special casing.
  // Regular attributes that just accept strings.],
  ["accentHeight", "accent-height"],
  ["alignmentBaseline", "alignment-baseline"],
  ["arabicForm", "arabic-form"],
  ["baselineShift", "baseline-shift"],
  ["capHeight", "cap-height"],
  ["clipPath", "clip-path"],
  ["clipRule", "clip-rule"],
  ["colorInterpolation", "color-interpolation"],
  ["colorInterpolationFilters", "color-interpolation-filters"],
  ["colorProfile", "color-profile"],
  ["colorRendering", "color-rendering"],
  ["dominantBaseline", "dominant-baseline"],
  ["enableBackground", "enable-background"],
  ["fillOpacity", "fill-opacity"],
  ["fillRule", "fill-rule"],
  ["floodColor", "flood-color"],
  ["floodOpacity", "flood-opacity"],
  ["fontFamily", "font-family"],
  ["fontSize", "font-size"],
  ["fontSizeAdjust", "font-size-adjust"],
  ["fontStretch", "font-stretch"],
  ["fontStyle", "font-style"],
  ["fontVariant", "font-variant"],
  ["fontWeight", "font-weight"],
  ["glyphName", "glyph-name"],
  ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
  ["glyphOrientationVertical", "glyph-orientation-vertical"],
  ["horizAdvX", "horiz-adv-x"],
  ["horizOriginX", "horiz-origin-x"],
  ["imageRendering", "image-rendering"],
  ["letterSpacing", "letter-spacing"],
  ["lightingColor", "lighting-color"],
  ["markerEnd", "marker-end"],
  ["markerMid", "marker-mid"],
  ["markerStart", "marker-start"],
  ["maskType", "mask-type"],
  ["overlinePosition", "overline-position"],
  ["overlineThickness", "overline-thickness"],
  ["paintOrder", "paint-order"],
  ["panose-1", "panose-1"],
  ["pointerEvents", "pointer-events"],
  ["renderingIntent", "rendering-intent"],
  ["shapeRendering", "shape-rendering"],
  ["stopColor", "stop-color"],
  ["stopOpacity", "stop-opacity"],
  ["strikethroughPosition", "strikethrough-position"],
  ["strikethroughThickness", "strikethrough-thickness"],
  ["strokeDasharray", "stroke-dasharray"],
  ["strokeDashoffset", "stroke-dashoffset"],
  ["strokeLinecap", "stroke-linecap"],
  ["strokeLinejoin", "stroke-linejoin"],
  ["strokeMiterlimit", "stroke-miterlimit"],
  ["strokeOpacity", "stroke-opacity"],
  ["strokeWidth", "stroke-width"],
  ["textAnchor", "text-anchor"],
  ["textDecoration", "text-decoration"],
  ["textRendering", "text-rendering"],
  ["transformOrigin", "transform-origin"],
  ["underlinePosition", "underline-position"],
  ["underlineThickness", "underline-thickness"],
  ["unicodeBidi", "unicode-bidi"],
  ["unicodeRange", "unicode-range"],
  ["unitsPerEm", "units-per-em"],
  ["vAlphabetic", "v-alphabetic"],
  ["vHanging", "v-hanging"],
  ["vIdeographic", "v-ideographic"],
  ["vMathematical", "v-mathematical"],
  ["vectorEffect", "vector-effect"],
  ["vertAdvY", "vert-adv-y"],
  ["vertOriginX", "vert-origin-x"],
  ["vertOriginY", "vert-origin-y"],
  ["wordSpacing", "word-spacing"],
  ["writingMode", "writing-mode"],
  ["xmlnsXlink", "xmlns:xlink"],
  ["xHeight", "x-height"]
]);
function getAttributeAlias_default(name) {
  return aliases.get(name) || name;
}

// ../facebook/react/packages/react-dom-bindings/src/shared/ReactDOMInvalidARIAHook.js
var rARIA = new RegExp("^(aria)-[" + ATTRIBUTE_NAME_CHAR + "]*$"), rARIACamel = new RegExp("^(aria)[A-Z][" + ATTRIBUTE_NAME_CHAR + "]*$");

// ../facebook/react/packages/react-dom-bindings/src/shared/sanitizeURL.js
var isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*\:/i;
function sanitizeURL(url) {
  return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
}
var sanitizeURL_default = sanitizeURL;

// ../facebook/react/packages/react-dom-bindings/src/events/CurrentReplayingEvent.js
var currentReplayingEvent = null;
function setReplayingEvent(event) {
  currentReplayingEvent = event;
}
function resetReplayingEvent() {
  currentReplayingEvent = null;
}
function isReplayingEvent(event) {
  return event === currentReplayingEvent;
}

// ../facebook/react/packages/react-dom-bindings/src/events/getEventTarget.js
function getEventTarget(nativeEvent) {
  let target = nativeEvent.target || nativeEvent.srcElement || window;
  return target.correspondingUseElement && (target = target.correspondingUseElement), target.nodeType === 3 ? target.parentNode : target;
}
var getEventTarget_default = getEventTarget;

// ../facebook/react/packages/react-dom-bindings/src/events/ReactDOMControlledComponent.js
var restoreTarget = null, restoreQueue = null;
function restoreStateOfTarget(target) {
  let internalInstance = getInstanceFromNode(target);
  if (!internalInstance)
    return;
  let stateNode = internalInstance.stateNode;
  if (stateNode) {
    let props = getFiberCurrentPropsFromNode(stateNode);
    restoreControlledState(
      internalInstance.stateNode,
      internalInstance.type,
      props
    );
  }
}
function enqueueStateRestore(target) {
  restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
}
function needsStateRestore() {
  return restoreTarget !== null || restoreQueue !== null;
}
function restoreStateIfNeeded() {
  if (!restoreTarget)
    return;
  let target = restoreTarget, queuedTargets = restoreQueue;
  if (restoreTarget = null, restoreQueue = null, restoreStateOfTarget(target), queuedTargets)
    for (let i = 0; i < queuedTargets.length; i++)
      restoreStateOfTarget(queuedTargets[i]);
}

// ../facebook/react/packages/react-dom-bindings/src/events/ReactDOMUpdateBatching.js
var isInsideEventHandler = !1;
function finishEventHandler() {
  needsStateRestore() && (flushSyncWork(), restoreStateIfNeeded());
}
function batchedUpdates2(fn, a, b) {
  if (isInsideEventHandler)
    return fn(a, b);
  isInsideEventHandler = !0;
  try {
    return batchedUpdates(fn, a, b);
  } finally {
    isInsideEventHandler = !1, finishEventHandler();
  }
}

// ../facebook/react/packages/react-dom-bindings/src/events/getListener.js
function isInteractive(tag) {
  return tag === "button" || tag === "input" || tag === "select" || tag === "textarea";
}
function shouldPreventMouseEvent(name, type, props) {
  switch (name) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      return !!(props.disabled && isInteractive(type));
    default:
      return !1;
  }
}
function getListener(inst, registrationName) {
  let stateNode = inst.stateNode;
  if (stateNode === null)
    return null;
  let props = getFiberCurrentPropsFromNode(stateNode);
  if (props === null)
    return null;
  let listener = props[registrationName];
  if (shouldPreventMouseEvent(registrationName, inst.type, props))
    return null;
  if (listener && typeof listener != "function")
    throw new Error(
      `Expected \`${registrationName}\` listener to be a function, instead got a value of \`${typeof listener}\` type.`
    );
  return listener;
}

// ../facebook/react/packages/shared/ExecutionEnvironment.js
var canUseDOM = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";

// ../facebook/react/packages/react-dom-bindings/src/events/checkPassiveEvents.js
var passiveBrowserEventsSupported = !1;
if (canUseDOM)
  try {
    let options = {};
    Object.defineProperty(options, "passive", {
      get: function() {
        passiveBrowserEventsSupported = !0;
      }
    }), window.addEventListener("test", options, options), window.removeEventListener("test", options, options);
  } catch {
    passiveBrowserEventsSupported = !1;
  }

// ../facebook/react/packages/react-dom-bindings/src/events/EventListener.js
function addEventBubbleListener(target, eventType, listener) {
  return target.addEventListener(eventType, listener, !1), listener;
}
function addEventCaptureListener(target, eventType, listener) {
  return target.addEventListener(eventType, listener, !0), listener;
}
function addEventCaptureListenerWithPassiveFlag(target, eventType, listener, passive) {
  return target.addEventListener(eventType, listener, {
    capture: !0,
    passive
  }), listener;
}
function addEventBubbleListenerWithPassiveFlag(target, eventType, listener, passive) {
  return target.addEventListener(eventType, listener, {
    passive
  }), listener;
}
function removeEventListener(target, eventType, listener, capture) {
  target.removeEventListener(eventType, listener, capture);
}

// ../facebook/react/packages/react-dom-bindings/src/events/FallbackCompositionState.js
var root = null, startText = null, fallbackText = null;
function initialize(nativeEventTarget) {
  return root = nativeEventTarget, startText = getText(), !0;
}
function reset() {
  root = null, startText = null, fallbackText = null;
}
function getData() {
  if (fallbackText)
    return fallbackText;
  let start, startValue = startText, startLength = startValue.length, end, endValue = getText(), endLength = endValue.length;
  for (start = 0; start < startLength && startValue[start] === endValue[start]; start++)
    ;
  let minEnd = startLength - start;
  for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++)
    ;
  let sliceTail = end > 1 ? 1 - end : void 0;
  return fallbackText = endValue.slice(start, sliceTail), fallbackText;
}
function getText() {
  return "value" in root ? root.value : root.textContent;
}

// ../facebook/react/packages/react-dom-bindings/src/events/getEventCharCode.js
function getEventCharCode(nativeEvent) {
  let charCode, keyCode = nativeEvent.keyCode;
  return "charCode" in nativeEvent ? (charCode = nativeEvent.charCode, charCode === 0 && keyCode === 13 && (charCode = 13)) : charCode = keyCode, charCode === 10 && (charCode = 13), charCode >= 32 || charCode === 13 ? charCode : 0;
}
var getEventCharCode_default = getEventCharCode;

// ../facebook/react/packages/react-dom-bindings/src/events/SyntheticEvent.js
function functionThatReturnsTrue() {
  return !0;
}
function functionThatReturnsFalse() {
  return !1;
}
function createSyntheticEvent(Interface) {
  function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
    this._reactName = reactName, this._targetInst = targetInst, this.type = reactEventType, this.nativeEvent = nativeEvent, this.target = nativeEventTarget, this.currentTarget = null;
    for (let propName in Interface) {
      if (!Interface.hasOwnProperty(propName))
        continue;
      let normalize = Interface[propName];
      normalize ? this[propName] = normalize(nativeEvent) : this[propName] = nativeEvent[propName];
    }
    return (nativeEvent.defaultPrevented != null ? nativeEvent.defaultPrevented : nativeEvent.returnValue === !1) ? this.isDefaultPrevented = functionThatReturnsTrue : this.isDefaultPrevented = functionThatReturnsFalse, this.isPropagationStopped = functionThatReturnsFalse, this;
  }
  return assign_default(SyntheticBaseEvent.prototype, {
    // $FlowFixMe[missing-this-annot]
    preventDefault: function() {
      this.defaultPrevented = !0;
      let event = this.nativeEvent;
      event && (event.preventDefault ? event.preventDefault() : typeof event.returnValue != "unknown" && (event.returnValue = !1), this.isDefaultPrevented = functionThatReturnsTrue);
    },
    // $FlowFixMe[missing-this-annot]
    stopPropagation: function() {
      let event = this.nativeEvent;
      event && (event.stopPropagation ? event.stopPropagation() : typeof event.cancelBubble != "unknown" && (event.cancelBubble = !0), this.isPropagationStopped = functionThatReturnsTrue);
    },
    /**
     * We release all dispatched `SyntheticEvent`s after each event loop, adding
     * them back into the pool. This allows a way to hold onto a reference that
     * won't be added back into the pool.
     */
    persist: function() {
    },
    /**
     * Checks if this event should be released back into the pool.
     *
     * @return {boolean} True if this should not be released, false otherwise.
     */
    isPersistent: functionThatReturnsTrue
  }), SyntheticBaseEvent;
}
var EventInterface = {
  eventPhase: 0,
  bubbles: 0,
  cancelable: 0,
  timeStamp: function(event) {
    return event.timeStamp || Date.now();
  },
  defaultPrevented: 0,
  isTrusted: 0
}, SyntheticEvent = createSyntheticEvent(EventInterface), UIEventInterface = {
  ...EventInterface,
  view: 0,
  detail: 0
}, SyntheticUIEvent = createSyntheticEvent(UIEventInterface), lastMovementX, lastMovementY, lastMouseEvent;
function updateMouseMovementPolyfillState(event) {
  event !== lastMouseEvent && (lastMouseEvent && event.type === "mousemove" ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : (lastMovementX = 0, lastMovementY = 0), lastMouseEvent = event);
}
var MouseEventInterface = {
  ...UIEventInterface,
  screenX: 0,
  screenY: 0,
  clientX: 0,
  clientY: 0,
  pageX: 0,
  pageY: 0,
  ctrlKey: 0,
  shiftKey: 0,
  altKey: 0,
  metaKey: 0,
  getModifierState: getEventModifierState,
  button: 0,
  buttons: 0,
  relatedTarget: function(event) {
    return event.relatedTarget === void 0 ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
  },
  movementX: function(event) {
    return "movementX" in event ? event.movementX : (updateMouseMovementPolyfillState(event), lastMovementX);
  },
  movementY: function(event) {
    return "movementY" in event ? event.movementY : lastMovementY;
  }
}, SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface), DragEventInterface = {
  ...MouseEventInterface,
  dataTransfer: 0
}, SyntheticDragEvent = createSyntheticEvent(DragEventInterface), FocusEventInterface = {
  ...UIEventInterface,
  relatedTarget: 0
}, SyntheticFocusEvent = createSyntheticEvent(FocusEventInterface), AnimationEventInterface = {
  ...EventInterface,
  animationName: 0,
  elapsedTime: 0,
  pseudoElement: 0
}, SyntheticAnimationEvent = createSyntheticEvent(
  AnimationEventInterface
), ClipboardEventInterface = {
  ...EventInterface,
  clipboardData: function(event) {
    return "clipboardData" in event ? event.clipboardData : window.clipboardData;
  }
}, SyntheticClipboardEvent = createSyntheticEvent(
  ClipboardEventInterface
), CompositionEventInterface = {
  ...EventInterface,
  data: 0
}, SyntheticCompositionEvent = createSyntheticEvent(
  CompositionEventInterface
), SyntheticInputEvent = SyntheticCompositionEvent, normalizeKey = {
  Esc: "Escape",
  Spacebar: " ",
  Left: "ArrowLeft",
  Up: "ArrowUp",
  Right: "ArrowRight",
  Down: "ArrowDown",
  Del: "Delete",
  Win: "OS",
  Menu: "ContextMenu",
  Apps: "ContextMenu",
  Scroll: "ScrollLock",
  MozPrintableKey: "Unidentified"
}, translateToKey = {
  8: "Backspace",
  9: "Tab",
  12: "Clear",
  13: "Enter",
  16: "Shift",
  17: "Control",
  18: "Alt",
  19: "Pause",
  20: "CapsLock",
  27: "Escape",
  32: " ",
  33: "PageUp",
  34: "PageDown",
  35: "End",
  36: "Home",
  37: "ArrowLeft",
  38: "ArrowUp",
  39: "ArrowRight",
  40: "ArrowDown",
  45: "Insert",
  46: "Delete",
  112: "F1",
  113: "F2",
  114: "F3",
  115: "F4",
  116: "F5",
  117: "F6",
  118: "F7",
  119: "F8",
  120: "F9",
  121: "F10",
  122: "F11",
  123: "F12",
  144: "NumLock",
  145: "ScrollLock",
  224: "Meta"
};
function getEventKey(nativeEvent) {
  if (nativeEvent.key) {
    let key = (
      // $FlowFixMe[invalid-computed-prop] unable to index with a `mixed` value
      normalizeKey[nativeEvent.key] || nativeEvent.key
    );
    if (key !== "Unidentified")
      return key;
  }
  if (nativeEvent.type === "keypress") {
    let charCode = getEventCharCode_default(
      // $FlowFixMe[incompatible-type] unable to narrow to `KeyboardEvent`
      nativeEvent
    );
    return charCode === 13 ? "Enter" : String.fromCharCode(charCode);
  }
  return nativeEvent.type === "keydown" || nativeEvent.type === "keyup" ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
}
var modifierKeyToProp = {
  Alt: "altKey",
  Control: "ctrlKey",
  Meta: "metaKey",
  Shift: "shiftKey"
};
function modifierStateGetter(keyArg) {
  let nativeEvent = this.nativeEvent;
  if (nativeEvent.getModifierState)
    return nativeEvent.getModifierState(keyArg);
  let keyProp = modifierKeyToProp[keyArg];
  return keyProp ? !!nativeEvent[keyProp] : !1;
}
function getEventModifierState(nativeEvent) {
  return modifierStateGetter;
}
var KeyboardEventInterface = {
  ...UIEventInterface,
  key: getEventKey,
  code: 0,
  location: 0,
  ctrlKey: 0,
  shiftKey: 0,
  altKey: 0,
  metaKey: 0,
  repeat: 0,
  locale: 0,
  getModifierState: getEventModifierState,
  // Legacy Interface
  charCode: function(event) {
    return event.type === "keypress" ? getEventCharCode_default(
      // $FlowFixMe[incompatible-type] unable to narrow to `KeyboardEvent`
      event
    ) : 0;
  },
  keyCode: function(event) {
    return event.type === "keydown" || event.type === "keyup" ? event.keyCode : 0;
  },
  which: function(event) {
    return event.type === "keypress" ? getEventCharCode_default(
      // $FlowFixMe[incompatible-type] unable to narrow to `KeyboardEvent`
      event
    ) : event.type === "keydown" || event.type === "keyup" ? event.keyCode : 0;
  }
}, SyntheticKeyboardEvent = createSyntheticEvent(
  KeyboardEventInterface
), PointerEventInterface = {
  ...MouseEventInterface,
  pointerId: 0,
  width: 0,
  height: 0,
  pressure: 0,
  tangentialPressure: 0,
  tiltX: 0,
  tiltY: 0,
  twist: 0,
  pointerType: 0,
  isPrimary: 0
}, SyntheticPointerEvent = createSyntheticEvent(
  PointerEventInterface
), SubmitEventInterface = {
  ...EventInterface,
  submitter: 0
}, SyntheticSubmitEvent = createSyntheticEvent(SubmitEventInterface), TouchEventInterface = {
  ...UIEventInterface,
  touches: 0,
  targetTouches: 0,
  changedTouches: 0,
  altKey: 0,
  metaKey: 0,
  ctrlKey: 0,
  shiftKey: 0,
  getModifierState: getEventModifierState
}, SyntheticTouchEvent = createSyntheticEvent(TouchEventInterface), TransitionEventInterface = {
  ...EventInterface,
  propertyName: 0,
  elapsedTime: 0,
  pseudoElement: 0
}, SyntheticTransitionEvent = createSyntheticEvent(
  TransitionEventInterface
), WheelEventInterface = {
  ...MouseEventInterface,
  deltaX(event) {
    return "deltaX" in event ? event.deltaX : (
      // Fallback to `wheelDeltaX` for Webkit and normalize (right is positive).
      "wheelDeltaX" in event ? (
        // $FlowFixMe[unsafe-arithmetic] assuming this is a number
        -event.wheelDeltaX
      ) : 0
    );
  },
  deltaY(event) {
    return "deltaY" in event ? event.deltaY : (
      // Fallback to `wheelDeltaY` for Webkit and normalize (down is positive).
      "wheelDeltaY" in event ? (
        // $FlowFixMe[unsafe-arithmetic] assuming this is a number
        -event.wheelDeltaY
      ) : (
        // Fallback to `wheelDelta` for IE<9 and normalize (down is positive).
        "wheelDelta" in event ? (
          // $FlowFixMe[unsafe-arithmetic] assuming this is a number
          -event.wheelDelta
        ) : 0
      )
    );
  },
  deltaZ: 0,
  // Browsers without "deltaMode" is reporting in raw wheel delta where one
  // notch on the scroll is always +/- 120, roughly equivalent to pixels.
  // A good approximation of DOM_DELTA_LINE (1) is 5% of viewport size or
  // ~40 pixels, for DOM_DELTA_SCREEN (2) it is 87.5% of viewport size.
  deltaMode: 0
}, SyntheticWheelEvent = createSyntheticEvent(WheelEventInterface), ToggleEventInterface = {
  ...EventInterface,
  newState: 0,
  oldState: 0,
  source: 0
}, SyntheticToggleEvent = createSyntheticEvent(ToggleEventInterface);

// ../facebook/react/packages/react-dom-bindings/src/events/plugins/BeforeInputEventPlugin.js
var END_KEYCODES = [9, 13, 27, 32], START_KEYCODE = 229, canUseCompositionEvent = canUseDOM && "CompositionEvent" in window, documentMode = null;
canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode, useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && documentMode > 8 && documentMode <= 11), SPACEBAR_CODE = 32, SPACEBAR_CHAR = String.fromCharCode(SPACEBAR_CODE);
function registerEvents() {
  registerTwoPhaseEvent("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), registerTwoPhaseEvent("onCompositionEnd", [
    "compositionend",
    "focusout",
    "keydown",
    "keypress",
    "keyup",
    "mousedown"
  ]), registerTwoPhaseEvent("onCompositionStart", [
    "compositionstart",
    "focusout",
    "keydown",
    "keypress",
    "keyup",
    "mousedown"
  ]), registerTwoPhaseEvent("onCompositionUpdate", [
    "compositionupdate",
    "focusout",
    "keydown",
    "keypress",
    "keyup",
    "mousedown"
  ]);
}
var hasSpaceKeypress = !1;
function isKeypressCommand(nativeEvent) {
  return (nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) && // ctrlKey && altKey is equivalent to AltGr, and is not a command.
  !(nativeEvent.ctrlKey && nativeEvent.altKey);
}
function getCompositionEventType(domEventName) {
  switch (domEventName) {
    case "compositionstart":
      return "onCompositionStart";
    case "compositionend":
      return "onCompositionEnd";
    case "compositionupdate":
      return "onCompositionUpdate";
  }
}
function isFallbackCompositionStart(domEventName, nativeEvent) {
  return domEventName === "keydown" && nativeEvent.keyCode === START_KEYCODE;
}
function isFallbackCompositionEnd(domEventName, nativeEvent) {
  switch (domEventName) {
    case "keyup":
      return END_KEYCODES.indexOf(nativeEvent.keyCode) !== -1;
    case "keydown":
      return nativeEvent.keyCode !== START_KEYCODE;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function getDataFromCustomEvent(nativeEvent) {
  let detail = nativeEvent.detail;
  return typeof detail == "object" && "data" in detail ? detail.data : null;
}
function isUsingKoreanIME(nativeEvent) {
  return nativeEvent.locale === "ko";
}
var isComposing = !1;
function extractCompositionEvent(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget) {
  let eventType, fallbackData;
  if (canUseCompositionEvent ? eventType = getCompositionEventType(domEventName) : isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : isFallbackCompositionStart(domEventName, nativeEvent) && (eventType = "onCompositionStart"), !eventType)
    return null;
  useFallbackCompositionData && !isUsingKoreanIME(nativeEvent) && (!isComposing && eventType === "onCompositionStart" ? isComposing = initialize(nativeEventTarget) : eventType === "onCompositionEnd" && isComposing && (fallbackData = getData()));
  let listeners = accumulateTwoPhaseListeners(targetInst, eventType);
  if (listeners.length > 0) {
    let event = new SyntheticCompositionEvent(
      eventType,
      domEventName,
      null,
      nativeEvent,
      nativeEventTarget
    );
    if (dispatchQueue.push({ event, listeners }), fallbackData)
      event.data = fallbackData;
    else {
      let customData = getDataFromCustomEvent(nativeEvent);
      customData !== null && (event.data = customData);
    }
  }
}
function getNativeBeforeInputChars(domEventName, nativeEvent) {
  switch (domEventName) {
    case "compositionend":
      return getDataFromCustomEvent(nativeEvent);
    case "keypress":
      return nativeEvent.which !== SPACEBAR_CODE ? null : (hasSpaceKeypress = !0, SPACEBAR_CHAR);
    case "textInput":
      let chars = nativeEvent.data;
      return chars === SPACEBAR_CHAR && hasSpaceKeypress ? null : chars;
    default:
      return null;
  }
}
function getFallbackBeforeInputChars(domEventName, nativeEvent) {
  if (isComposing) {
    if (domEventName === "compositionend" || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent)) {
      let chars = getData();
      return reset(), isComposing = !1, chars;
    }
    return null;
  }
  switch (domEventName) {
    case "paste":
      return null;
    case "keypress":
      if (!isKeypressCommand(nativeEvent)) {
        if (nativeEvent.char && nativeEvent.char.length > 1)
          return nativeEvent.char;
        if (nativeEvent.which)
          return String.fromCharCode(nativeEvent.which);
      }
      return null;
    case "compositionend":
      return useFallbackCompositionData && !isUsingKoreanIME(nativeEvent) ? null : nativeEvent.data;
    default:
      return null;
  }
}
function extractBeforeInputEvent(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget) {
  let chars;
  if (canUseTextInputEvent ? chars = getNativeBeforeInputChars(domEventName, nativeEvent) : chars = getFallbackBeforeInputChars(domEventName, nativeEvent), !chars)
    return null;
  let listeners = accumulateTwoPhaseListeners(targetInst, "onBeforeInput");
  if (listeners.length > 0) {
    let event = new SyntheticInputEvent(
      "onBeforeInput",
      "beforeinput",
      null,
      nativeEvent,
      nativeEventTarget
    );
    dispatchQueue.push({ event, listeners }), event.data = chars;
  }
}
function extractEvents(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  extractCompositionEvent(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget
  ), extractBeforeInputEvent(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget
  );
}

// ../facebook/react/packages/react-dom-bindings/src/events/isTextInputElement.js
var supportedInputTypes = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0
};
function isTextInputElement(elem) {
  let nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
  return nodeName === "input" ? !!supportedInputTypes[elem.type] : nodeName === "textarea";
}
var isTextInputElement_default = isTextInputElement;

// ../facebook/react/packages/react-dom-bindings/src/events/isEventSupported.js
function isEventSupported(eventNameSuffix) {
  if (!canUseDOM)
    return !1;
  let eventName = "on" + eventNameSuffix, isSupported = eventName in document;
  if (!isSupported) {
    let element = document.createElement("div");
    element.setAttribute(eventName, "return;"), isSupported = typeof element[eventName] == "function";
  }
  return isSupported;
}
var isEventSupported_default = isEventSupported;

// ../facebook/react/packages/react-dom-bindings/src/events/plugins/ChangeEventPlugin.js
function registerEvents2() {
  registerTwoPhaseEvent("onChange", [
    "change",
    "click",
    "focusin",
    "focusout",
    "input",
    "keydown",
    "keyup",
    "selectionchange"
  ]);
}
function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
  enqueueStateRestore(target);
  let listeners = accumulateTwoPhaseListeners(inst, "onChange");
  if (listeners.length > 0) {
    let event = new SyntheticEvent(
      "onChange",
      "change",
      null,
      nativeEvent,
      target
    );
    dispatchQueue.push({ event, listeners });
  }
}
var activeElement = null, activeElementInst = null;
function shouldUseChangeEvent(elem) {
  let nodeName = elem.nodeName && elem.nodeName.toLowerCase();
  return nodeName === "select" || nodeName === "input" && elem.type === "file";
}
function manualDispatchChangeEvent(nativeEvent) {
  let dispatchQueue = [];
  createAndAccumulateChangeEvent(
    dispatchQueue,
    activeElementInst,
    nativeEvent,
    getEventTarget_default(nativeEvent)
  ), batchedUpdates2(runEventInBatch, dispatchQueue);
}
function runEventInBatch(dispatchQueue) {
  processDispatchQueue(dispatchQueue, 0);
}
function getInstIfValueChanged(targetInst) {
  let targetNode = getNodeFromInstance(targetInst);
  if (updateValueIfChanged(targetNode))
    return targetInst;
}
function getTargetInstForChangeEvent(domEventName, targetInst) {
  if (domEventName === "change")
    return targetInst;
}
var isInputEventSupported = !1;
canUseDOM && (isInputEventSupported = isEventSupported_default("input") && (!document.documentMode || document.documentMode > 9));
function startWatchingForValueChange(target, targetInst) {
  activeElement = target, activeElementInst = targetInst, activeElement.attachEvent("onpropertychange", handlePropertyChange);
}
function stopWatchingForValueChange() {
  activeElement && (activeElement.detachEvent("onpropertychange", handlePropertyChange), activeElement = null, activeElementInst = null);
}
function handlePropertyChange(nativeEvent) {
  nativeEvent.propertyName === "value" && getInstIfValueChanged(activeElementInst) && manualDispatchChangeEvent(nativeEvent);
}
function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
  domEventName === "focusin" ? (stopWatchingForValueChange(), startWatchingForValueChange(target, targetInst)) : domEventName === "focusout" && stopWatchingForValueChange();
}
function getTargetInstForInputEventPolyfill(domEventName, targetInst) {
  if (domEventName === "selectionchange" || domEventName === "keyup" || domEventName === "keydown")
    return getInstIfValueChanged(activeElementInst);
}
function shouldUseClickEvent(elem) {
  let nodeName = elem.nodeName;
  return nodeName && nodeName.toLowerCase() === "input" && (elem.type === "checkbox" || elem.type === "radio");
}
function getTargetInstForClickEvent(domEventName, targetInst) {
  if (domEventName === "click")
    return getInstIfValueChanged(targetInst);
}
function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
  if (domEventName === "input" || domEventName === "change")
    return getInstIfValueChanged(targetInst);
}
function extractEvents2(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  let targetNode = targetInst ? getNodeFromInstance(targetInst) : window, getTargetInstFunc, handleEventFunc;
  if (shouldUseChangeEvent(targetNode) ? getTargetInstFunc = getTargetInstForChangeEvent : isTextInputElement_default(targetNode) ? isInputEventSupported ? getTargetInstFunc = getTargetInstForInputOrChangeEvent : (getTargetInstFunc = getTargetInstForInputEventPolyfill, handleEventFunc = handleEventsForInputEventPolyfill) : shouldUseClickEvent(targetNode) ? getTargetInstFunc = getTargetInstForClickEvent : targetInst && isCustomElement_default(targetInst.elementType, targetInst.memoizedProps) && (getTargetInstFunc = getTargetInstForChangeEvent), getTargetInstFunc) {
    let inst = getTargetInstFunc(domEventName, targetInst);
    if (inst) {
      createAndAccumulateChangeEvent(
        dispatchQueue,
        inst,
        nativeEvent,
        nativeEventTarget
      );
      return;
    }
  }
  handleEventFunc && handleEventFunc(domEventName, targetNode, targetInst);
}

// ../facebook/react/packages/react-dom-bindings/src/events/plugins/EnterLeaveEventPlugin.js
function registerEvents3() {
  registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]), registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]), registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]), registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
}
function extractEvents3(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  let isOverEvent = domEventName === "mouseover" || domEventName === "pointerover", isOutEvent = domEventName === "mouseout" || domEventName === "pointerout";
  if (isOverEvent && !isReplayingEvent(nativeEvent)) {
    let related = nativeEvent.relatedTarget || nativeEvent.fromElement;
    if (related && (getClosestInstanceFromNode(related) || isContainerMarkedAsRoot(related)))
      return;
  }
  if (!isOutEvent && !isOverEvent)
    return;
  let win;
  if (nativeEventTarget.window === nativeEventTarget)
    win = nativeEventTarget;
  else {
    let doc = nativeEventTarget.ownerDocument;
    doc ? win = doc.defaultView || doc.parentWindow : win = window;
  }
  let from, to;
  if (isOutEvent) {
    let related = nativeEvent.relatedTarget || nativeEvent.toElement;
    if (from = targetInst, to = related ? getClosestInstanceFromNode(related) : null, to !== null) {
      let nearestMounted = getNearestMountedFiber(to), tag = to.tag;
      (to !== nearestMounted || tag !== 5 && tag !== 27 && tag !== 6) && (to = null);
    }
  } else
    from = null, to = targetInst;
  if (from === to)
    return;
  let SyntheticEventCtor = SyntheticMouseEvent, leaveEventType = "onMouseLeave", enterEventType = "onMouseEnter", eventTypePrefix = "mouse";
  (domEventName === "pointerout" || domEventName === "pointerover") && (SyntheticEventCtor = SyntheticPointerEvent, leaveEventType = "onPointerLeave", enterEventType = "onPointerEnter", eventTypePrefix = "pointer");
  let fromNode = from == null ? win : getNodeFromInstance(from), toNode = to == null ? win : getNodeFromInstance(to), leave = new SyntheticEventCtor(
    leaveEventType,
    eventTypePrefix + "leave",
    from,
    nativeEvent,
    nativeEventTarget
  );
  leave.target = fromNode, leave.relatedTarget = toNode;
  let enter = null;
  if (getClosestInstanceFromNode(nativeEventTarget) === targetInst) {
    let enterEvent = new SyntheticEventCtor(
      enterEventType,
      eventTypePrefix + "enter",
      to,
      nativeEvent,
      nativeEventTarget
    );
    enterEvent.target = toNode, enterEvent.relatedTarget = fromNode, enter = enterEvent;
  }
  accumulateEnterLeaveTwoPhaseListeners(dispatchQueue, leave, enter, from, to);
}

// ../facebook/react/packages/shared/objectIs.js
function is(x, y) {
  return x === y && (x !== 0 || 1 / x === 1 / y) || x !== x && y !== y;
}
var objectIs = (
  // $FlowFixMe[method-unbinding]
  typeof Object.is == "function" ? Object.is : is
), objectIs_default = objectIs;

// ../facebook/react/packages/shared/shallowEqual.js
function shallowEqual(objA, objB) {
  if (objectIs_default(objA, objB))
    return !0;
  if (typeof objA != "object" || objA === null || typeof objB != "object" || objB === null)
    return !1;
  let keysA = Object.keys(objA), keysB = Object.keys(objB);
  if (keysA.length !== keysB.length)
    return !1;
  for (let i = 0; i < keysA.length; i++) {
    let currentKey = keysA[i];
    if (!hasOwnProperty_default.call(objB, currentKey) || // $FlowFixMe[incompatible-use] lost refinement of `objB`
    !objectIs_default(objA[currentKey], objB[currentKey]))
      return !1;
  }
  return !0;
}
var shallowEqual_default = shallowEqual;

// ../facebook/react/packages/react-dom-bindings/src/client/getActiveElement.js
function getActiveElement(doc) {
  if (doc = doc || (typeof document < "u" ? document : void 0), typeof doc > "u")
    return null;
  try {
    return doc.activeElement || doc.body;
  } catch {
    return doc.body;
  }
}

// ../facebook/react/packages/react-dom-bindings/src/client/getNodeForCharacterOffset.js
function getLeafNode(node) {
  for (; node && node.firstChild; )
    node = node.firstChild;
  return node;
}
function getSiblingNode(node) {
  for (; node; ) {
    if (node.nextSibling)
      return node.nextSibling;
    node = node.parentNode;
  }
}
function getNodeForCharacterOffset(root2, offset) {
  let node = getLeafNode(root2), nodeStart = 0, nodeEnd = 0;
  for (; node; ) {
    if (node.nodeType === 3) {
      if (nodeEnd = nodeStart + node.textContent.length, nodeStart <= offset && nodeEnd >= offset)
        return {
          node,
          offset: offset - nodeStart
        };
      nodeStart = nodeEnd;
    }
    node = getLeafNode(getSiblingNode(node));
  }
}
var getNodeForCharacterOffset_default = getNodeForCharacterOffset;

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMSelection.js
function getOffsets(outerNode) {
  let { ownerDocument } = outerNode, win = ownerDocument && ownerDocument.defaultView || window, selection = win.getSelection && win.getSelection();
  if (!selection || selection.rangeCount === 0)
    return null;
  let { anchorNode, anchorOffset, focusNode, focusOffset } = selection;
  try {
    anchorNode.nodeType, focusNode.nodeType;
  } catch {
    return null;
  }
  return getModernOffsetsFromPoints(
    outerNode,
    anchorNode,
    anchorOffset,
    focusNode,
    focusOffset
  );
}
function getModernOffsetsFromPoints(outerNode, anchorNode, anchorOffset, focusNode, focusOffset) {
  let length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = outerNode, parentNode = null;
  outer: for (; ; ) {
    let next = null;
    for (; node === anchorNode && (anchorOffset === 0 || node.nodeType === 3) && (start = length + anchorOffset), node === focusNode && (focusOffset === 0 || node.nodeType === 3) && (end = length + focusOffset), node.nodeType === 3 && (length += node.nodeValue.length), (next = node.firstChild) !== null; )
      parentNode = node, node = next;
    for (; ; ) {
      if (node === outerNode)
        break outer;
      if (parentNode === anchorNode && ++indexWithinAnchor === anchorOffset && (start = length), parentNode === focusNode && ++indexWithinFocus === focusOffset && (end = length), (next = node.nextSibling) !== null)
        break;
      node = parentNode, parentNode = node.parentNode;
    }
    node = next;
  }
  return start === -1 || end === -1 ? null : {
    start,
    end
  };
}
function setOffsets(node, offsets) {
  let doc = node.ownerDocument || document, win = doc && doc.defaultView || window;
  if (!win.getSelection)
    return;
  let selection = win.getSelection(), length = node.textContent.length, start = Math.min(offsets.start, length), end = offsets.end === void 0 ? start : Math.min(offsets.end, length);
  if (!selection.extend && start > end) {
    let temp = end;
    end = start, start = temp;
  }
  let startMarker = getNodeForCharacterOffset_default(node, start), endMarker = getNodeForCharacterOffset_default(node, end);
  if (startMarker && endMarker) {
    if (selection.rangeCount === 1 && selection.anchorNode === startMarker.node && selection.anchorOffset === startMarker.offset && selection.focusNode === endMarker.node && selection.focusOffset === endMarker.offset)
      return;
    let range = doc.createRange();
    range.setStart(startMarker.node, startMarker.offset), selection.removeAllRanges(), start > end ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
  }
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactInputSelection.js
function isTextNode(node) {
  return node && node.nodeType === 3;
}
function containsNode(outerNode, innerNode) {
  return !outerNode || !innerNode ? !1 : outerNode === innerNode ? !0 : isTextNode(outerNode) ? !1 : isTextNode(innerNode) ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : !1;
}
function isInDocument(node) {
  return node && node.ownerDocument && containsNode(node.ownerDocument.documentElement, node);
}
function isSameOriginFrame(iframe) {
  try {
    return typeof iframe.contentWindow.location.href == "string";
  } catch {
    return !1;
  }
}
function getActiveElementDeep(containerInfo) {
  let win = containerInfo != null && containerInfo.ownerDocument != null && containerInfo.ownerDocument.defaultView != null ? containerInfo.ownerDocument.defaultView : window, element = getActiveElement(win.document);
  for (; element instanceof win.HTMLIFrameElement; ) {
    if (isSameOriginFrame(element))
      win = element.contentWindow;
    else
      return element;
    element = getActiveElement(win.document);
  }
  return element;
}
function hasSelectionCapabilities(elem) {
  let nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
  return nodeName && (nodeName === "input" && (elem.type === "text" || elem.type === "search" || elem.type === "tel" || elem.type === "url" || elem.type === "password") || nodeName === "textarea" || elem.contentEditable === "true");
}
function getSelectionInformation(containerInfo) {
  let focusedElem = getActiveElementDeep(containerInfo);
  return {
    focusedElem,
    selectionRange: hasSelectionCapabilities(focusedElem) ? getSelection(focusedElem) : null
  };
}
function restoreSelection(priorSelectionInformation, containerInfo) {
  let curFocusedElem = getActiveElementDeep(containerInfo), priorFocusedElem = priorSelectionInformation.focusedElem, priorSelectionRange = priorSelectionInformation.selectionRange;
  if (curFocusedElem !== priorFocusedElem && isInDocument(priorFocusedElem)) {
    priorSelectionRange !== null && hasSelectionCapabilities(priorFocusedElem) && setSelection(priorFocusedElem, priorSelectionRange);
    let ancestors = [], ancestor = priorFocusedElem;
    for (; ancestor = ancestor.parentNode; )
      ancestor.nodeType === 1 && ancestors.push({
        element: ancestor,
        left: ancestor.scrollLeft,
        top: ancestor.scrollTop
      });
    typeof priorFocusedElem.focus == "function" && priorFocusedElem.focus();
    for (let i = 0; i < ancestors.length; i++) {
      let info = ancestors[i];
      info.element.scrollLeft = info.left, info.element.scrollTop = info.top;
    }
  }
}
function getSelection(input) {
  let selection;
  return "selectionStart" in input ? selection = {
    start: input.selectionStart,
    end: input.selectionEnd
  } : selection = getOffsets(input), selection || { start: 0, end: 0 };
}
function setSelection(input, offsets) {
  let start = offsets.start, end = offsets.end;
  end === void 0 && (end = start), "selectionStart" in input ? (input.selectionStart = start, input.selectionEnd = Math.min(end, input.value.length)) : setOffsets(input, offsets);
}

// ../facebook/react/packages/react-dom-bindings/src/events/plugins/SelectEventPlugin.js
var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && document.documentMode <= 11;
function registerEvents4() {
  registerTwoPhaseEvent("onSelect", [
    "focusout",
    "contextmenu",
    "dragend",
    "focusin",
    "keydown",
    "keyup",
    "mousedown",
    "mouseup",
    "selectionchange"
  ]);
}
var activeElement2 = null, activeElementInst2 = null, lastSelection = null, mouseDown = !1;
function getSelection2(node) {
  if ("selectionStart" in node && hasSelectionCapabilities(node))
    return {
      start: node.selectionStart,
      end: node.selectionEnd
    };
  {
    let selection = (node.ownerDocument && node.ownerDocument.defaultView || window).getSelection();
    return {
      anchorNode: selection.anchorNode,
      anchorOffset: selection.anchorOffset,
      focusNode: selection.focusNode,
      focusOffset: selection.focusOffset
    };
  }
}
function getEventTargetDocument(eventTarget) {
  return eventTarget.window === eventTarget ? eventTarget.document : eventTarget.nodeType === 9 ? eventTarget : eventTarget.ownerDocument;
}
function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
  let doc = getEventTargetDocument(nativeEventTarget);
  if (mouseDown || activeElement2 == null || activeElement2 !== getActiveElement(doc))
    return;
  let currentSelection = getSelection2(activeElement2);
  if (!lastSelection || !shallowEqual_default(lastSelection, currentSelection)) {
    lastSelection = currentSelection;
    let listeners = accumulateTwoPhaseListeners(
      activeElementInst2,
      "onSelect"
    );
    if (listeners.length > 0) {
      let event = new SyntheticEvent(
        "onSelect",
        "select",
        null,
        nativeEvent,
        nativeEventTarget
      );
      dispatchQueue.push({ event, listeners }), event.target = activeElement2;
    }
  }
}
function extractEvents4(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  let targetNode = targetInst ? getNodeFromInstance(targetInst) : window;
  switch (domEventName) {
    // Track the input node that has focus.
    case "focusin":
      (isTextInputElement_default(targetNode) || targetNode.contentEditable === "true") && (activeElement2 = targetNode, activeElementInst2 = targetInst, lastSelection = null);
      break;
    case "focusout":
      activeElement2 = null, activeElementInst2 = null, lastSelection = null;
      break;
    // Don't fire the event while the user is dragging. This matches the
    // semantics of the native select event.
    case "mousedown":
      mouseDown = !0;
      break;
    case "contextmenu":
    case "mouseup":
    case "dragend":
      mouseDown = !1, constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
      break;
    // Chrome and IE fire non-standard event when selection is changed (and
    // sometimes when it hasn't). IE's event fires out of order with respect
    // to key and input events on deletion, so we discard it.
    //
    // Firefox doesn't support selectionchange, so check selection status
    // after each key entry. The selection changes after keydown and before
    // keyup, but we check on keydown as well in the case of holding down a
    // key, when multiple keydown events are fired but only one keyup is.
    // This is also our approach for IE handling, for the reason above.
    case "selectionchange":
      if (skipSelectionChangeEvent)
        break;
    // falls through
    case "keydown":
    case "keyup":
      constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
  }
}

// ../facebook/react/packages/react-dom-bindings/src/events/getVendorPrefixedEventName.js
function makePrefixMap(styleProp, eventName) {
  let prefixes = {};
  return prefixes[styleProp.toLowerCase()] = eventName.toLowerCase(), prefixes["Webkit" + styleProp] = "webkit" + eventName, prefixes["Moz" + styleProp] = "moz" + eventName, prefixes;
}
var vendorPrefixes = {
  animationend: makePrefixMap("Animation", "AnimationEnd"),
  animationiteration: makePrefixMap("Animation", "AnimationIteration"),
  animationstart: makePrefixMap("Animation", "AnimationStart"),
  transitionrun: makePrefixMap("Transition", "TransitionRun"),
  transitionstart: makePrefixMap("Transition", "TransitionStart"),
  transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
  transitionend: makePrefixMap("Transition", "TransitionEnd")
}, prefixedEventNames = {}, style = {};
canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
function getVendorPrefixedEventName(eventName) {
  if (prefixedEventNames[eventName])
    return prefixedEventNames[eventName];
  if (!vendorPrefixes[eventName])
    return eventName;
  let prefixMap = vendorPrefixes[eventName];
  for (let styleProp in prefixMap)
    if (prefixMap.hasOwnProperty(styleProp) && styleProp in style)
      return prefixedEventNames[eventName] = prefixMap[styleProp];
  return eventName;
}
var getVendorPrefixedEventName_default = getVendorPrefixedEventName;

// ../facebook/react/packages/react-dom-bindings/src/events/DOMEventNames.js
var ANIMATION_END = getVendorPrefixedEventName_default("animationend"), ANIMATION_ITERATION = getVendorPrefixedEventName_default("animationiteration"), ANIMATION_START = getVendorPrefixedEventName_default("animationstart"), TRANSITION_RUN = getVendorPrefixedEventName_default("transitionrun"), TRANSITION_START = getVendorPrefixedEventName_default("transitionstart"), TRANSITION_CANCEL = getVendorPrefixedEventName_default("transitioncancel"), TRANSITION_END = getVendorPrefixedEventName_default("transitionend");

// ../facebook/react/packages/react-dom-bindings/src/events/DOMEventProperties.js
var topLevelEventsToReactNames = /* @__PURE__ */ new Map(), simpleEventPluginEvents = [
  "abort",
  "auxClick",
  "beforeToggle",
  "cancel",
  "canPlay",
  "canPlayThrough",
  "click",
  "close",
  "contextMenu",
  "copy",
  "cut",
  "drag",
  "dragEnd",
  "dragEnter",
  "dragExit",
  "dragLeave",
  "dragOver",
  "dragStart",
  "drop",
  "durationChange",
  "emptied",
  "encrypted",
  "ended",
  "error",
  "fullscreenChange",
  "fullscreenError",
  "gotPointerCapture",
  "input",
  "invalid",
  "keyDown",
  "keyPress",
  "keyUp",
  "load",
  "loadedData",
  "loadedMetadata",
  "loadStart",
  "lostPointerCapture",
  "mouseDown",
  "mouseMove",
  "mouseOut",
  "mouseOver",
  "mouseUp",
  "paste",
  "pause",
  "play",
  "playing",
  "pointerCancel",
  "pointerDown",
  "pointerMove",
  "pointerOut",
  "pointerOver",
  "pointerUp",
  "progress",
  "rateChange",
  "reset",
  "resize",
  "seeked",
  "seeking",
  "stalled",
  "submit",
  "suspend",
  "timeUpdate",
  "touchCancel",
  "touchEnd",
  "touchStart",
  "volumeChange",
  "scroll",
  "toggle",
  "touchMove",
  "waiting",
  "wheel"
];
simpleEventPluginEvents.push("scrollEnd");
!1;
function registerSimpleEvent(domEventName, reactName) {
  topLevelEventsToReactNames.set(domEventName, reactName), registerTwoPhaseEvent(reactName, [domEventName]);
}
function registerSimpleEvents() {
  for (let i = 0; i < simpleEventPluginEvents.length; i++) {
    let eventName = simpleEventPluginEvents[i], domEventName = eventName.toLowerCase(), capitalizedEvent = eventName[0].toUpperCase() + eventName.slice(1);
    registerSimpleEvent(domEventName, "on" + capitalizedEvent);
  }
  registerSimpleEvent(ANIMATION_END, "onAnimationEnd"), registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration"), registerSimpleEvent(ANIMATION_START, "onAnimationStart"), registerSimpleEvent("dblclick", "onDoubleClick"), registerSimpleEvent("focusin", "onFocus"), registerSimpleEvent("focusout", "onBlur"), registerSimpleEvent(TRANSITION_RUN, "onTransitionRun"), registerSimpleEvent(TRANSITION_START, "onTransitionStart"), registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel"), registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
}

// ../facebook/react/packages/react-dom-bindings/src/events/plugins/SimpleEventPlugin.js
function extractEvents5(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  let reactName = topLevelEventsToReactNames.get(domEventName);
  if (reactName === void 0)
    return;
  let SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
  switch (domEventName) {
    case "keypress":
      if (getEventCharCode_default(nativeEvent) === 0)
        return;
    /* falls through */
    case "keydown":
    case "keyup":
      SyntheticEventCtor = SyntheticKeyboardEvent;
      break;
    case "focusin":
      reactEventType = "focus", SyntheticEventCtor = SyntheticFocusEvent;
      break;
    case "focusout":
      reactEventType = "blur", SyntheticEventCtor = SyntheticFocusEvent;
      break;
    case "beforeblur":
    case "afterblur":
      SyntheticEventCtor = SyntheticFocusEvent;
      break;
    case "click":
      if (nativeEvent.button === 2)
        return;
    /* falls through */
    case "auxclick":
    case "dblclick":
    case "mousedown":
    case "mousemove":
    case "mouseup":
    // TODO: Disabled elements should not respond to mouse events
    /* falls through */
    case "mouseout":
    case "mouseover":
    case "contextmenu":
      SyntheticEventCtor = SyntheticMouseEvent;
      break;
    case "drag":
    case "dragend":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "dragstart":
    case "drop":
      SyntheticEventCtor = SyntheticDragEvent;
      break;
    case "touchcancel":
    case "touchend":
    case "touchmove":
    case "touchstart":
      SyntheticEventCtor = SyntheticTouchEvent;
      break;
    case ANIMATION_END:
    case ANIMATION_ITERATION:
    case ANIMATION_START:
      SyntheticEventCtor = SyntheticAnimationEvent;
      break;
    case TRANSITION_END:
      SyntheticEventCtor = SyntheticTransitionEvent;
      break;
    case "scroll":
    case "scrollend":
      SyntheticEventCtor = SyntheticUIEvent;
      break;
    case "wheel":
      SyntheticEventCtor = SyntheticWheelEvent;
      break;
    case "copy":
    case "cut":
    case "paste":
      SyntheticEventCtor = SyntheticClipboardEvent;
      break;
    case "gotpointercapture":
    case "lostpointercapture":
    case "pointercancel":
    case "pointerdown":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "pointerup":
      SyntheticEventCtor = SyntheticPointerEvent;
      break;
    case "submit":
      SyntheticEventCtor = SyntheticSubmitEvent;
      break;
    case "toggle":
    case "beforetoggle":
      SyntheticEventCtor = SyntheticToggleEvent;
      break;
    default:
      break;
  }
  let inCapturePhase = (eventSystemFlags & 4) !== 0;
  if (!1) {
    let listeners = accumulateEventHandleNonManagedNodeListeners(
      // TODO: this cast may not make sense for events like
      // "focus" where React listens to e.g. "focusin".
      reactEventType,
      targetContainer,
      inCapturePhase
    );
    if (listeners.length > 0) {
      let event = new SyntheticEventCtor(
        reactName,
        reactEventType,
        null,
        nativeEvent,
        nativeEventTarget
      );
      dispatchQueue.push({ event, listeners });
    }
  } else {
    let accumulateTargetOnly = !inCapturePhase && // TODO: ideally, we'd eventually add all events from
    // nonDelegatedEvents list in DOMPluginEventSystem.
    // Then we can remove this special list.
    // This is a breaking change that can wait until React 18.
    (domEventName === "scroll" || domEventName === "scrollend"), listeners = accumulateSinglePhaseListeners(
      targetInst,
      reactName,
      nativeEvent.type,
      inCapturePhase,
      accumulateTargetOnly,
      nativeEvent
    );
    if (listeners.length > 0) {
      let event = new SyntheticEventCtor(
        reactName,
        reactEventType,
        null,
        nativeEvent,
        nativeEventTarget
      );
      dispatchQueue.push({ event, listeners });
    }
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberViewTransitionComponent.js
var globalClientIdCounter = 0;
function getViewTransitionName(props, instance) {
  if (props.name != null && props.name !== "auto")
    return props.name;
  if (instance.autoName !== null)
    return instance.autoName;
  let identifierPrefix = getCommittingRoot().identifierPrefix, globalClientId = globalClientIdCounter++, name = "_" + identifierPrefix + "t_" + globalClientId.toString(32) + "_";
  return instance.autoName = name, name;
}
function getClassNameByType(classByType) {
  if (classByType == null || typeof classByType == "string")
    return classByType;
  let className = null, activeTypes = getPendingTransitionTypes();
  if (activeTypes !== null)
    for (let i = 0; i < activeTypes.length; i++) {
      let match = classByType[activeTypes[i]];
      if (match != null) {
        if (match === "none")
          return "none";
        className == null ? className = match : className += " " + match;
      }
    }
  return className ?? classByType.default;
}
function getViewTransitionClassName(defaultClass, eventClass) {
  let className = getClassNameByType(defaultClass), eventClassName = getClassNameByType(eventClass);
  return eventClassName == null ? className === "auto" ? null : className : eventClassName === "auto" ? null : eventClassName;
}

// ../facebook/react/packages/shared/ReactOwnerStackReset.js
var getCurrentTime, hasPerformanceNow = (
  // $FlowFixMe[method-unbinding]
  typeof performance == "object" && typeof performance.now == "function"
);
if (hasPerformanceNow) {
  let localPerformance = performance;
  getCurrentTime = () => localPerformance.now();
} else {
  let localDate = Date;
  getCurrentTime = () => localDate.now();
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberPerformanceTrack.js
var supportsUserTiming = !1, COMPONENTS_TRACK = "Components \u269B", LANES_TRACK_GROUP = "Scheduler \u269B", currentTrack = "Blocking";
function setCurrentTrackFromLanes(lanes) {
  currentTrack = getGroupNameOfHighestPriorityLane(lanes);
}
function markAllLanesInOrder() {
  supportsUserTiming && (console.timeStamp(
    "Blocking Track",
    3e-3,
    3e-3,
    "Blocking",
    LANES_TRACK_GROUP,
    "primary-light"
  ), !1, console.timeStamp(
    "Transition Track",
    3e-3,
    3e-3,
    "Transition",
    LANES_TRACK_GROUP,
    "primary-light"
  ), console.timeStamp(
    "Suspense Track",
    3e-3,
    3e-3,
    "Suspense",
    LANES_TRACK_GROUP,
    "primary-light"
  ), console.timeStamp(
    "Idle Track",
    3e-3,
    3e-3,
    "Idle",
    LANES_TRACK_GROUP,
    "primary-light"
  ));
}
function logComponentTrigger(fiber, startTime, endTime, trigger) {
  if (supportsUserTiming) {
    reusableComponentOptions.start = startTime, reusableComponentOptions.end = endTime, reusableComponentDevToolDetails.color = "warning", reusableComponentDevToolDetails.tooltipText = trigger, reusableComponentDevToolDetails.properties = null;
    let debugTask = fiber._debugTask;
    performance.measure(trigger, reusableComponentOptions), performance.clearMeasures(trigger);
  }
}
function logComponentMount(fiber, startTime, endTime) {
  logComponentTrigger(fiber, startTime, endTime, "Mount");
}
function logComponentUnmount(fiber, startTime, endTime) {
  logComponentTrigger(fiber, startTime, endTime, "Unmount");
}
function logComponentReappeared(fiber, startTime, endTime) {
  logComponentTrigger(fiber, startTime, endTime, "Reconnect");
}
function logComponentDisappeared(fiber, startTime, endTime) {
  logComponentTrigger(fiber, startTime, endTime, "Disconnect");
}
function pushDeepEquality() {
  return !1;
}
var reusableComponentDevToolDetails = {
  color: "primary",
  properties: null,
  tooltipText: "",
  track: COMPONENTS_TRACK
}, reusableComponentOptions = {
  start: -0,
  end: -0,
  detail: {
    devtools: reusableComponentDevToolDetails
  }
};
function logComponentRender(fiber, startTime, endTime, wasHydrated, committedLanes) {
  let name = getComponentNameFromFiber(fiber);
  if (name !== null && supportsUserTiming) {
    let alternate = fiber.alternate, selfTime = fiber.actualDuration;
    if (alternate === null || alternate.child !== fiber.child)
      for (let child = fiber.child; child !== null; child = child.sibling)
        selfTime -= child.actualDuration;
    let color = selfTime < 0.5 ? wasHydrated ? "tertiary-light" : "primary-light" : selfTime < 10 ? wasHydrated ? "tertiary" : "primary" : selfTime < 100 ? wasHydrated ? "tertiary-dark" : "primary-dark" : "error";
    console.timeStamp(
      name,
      startTime,
      endTime,
      COMPONENTS_TRACK,
      void 0,
      color
    );
  }
}
function logComponentErrored(fiber, startTime, endTime, errors) {
  if (supportsUserTiming) {
    let name = getComponentNameFromFiber(fiber);
    if (name === null)
      return;
    console.timeStamp(
      name,
      startTime,
      endTime,
      COMPONENTS_TRACK,
      void 0,
      "error"
    );
  }
}
function logComponentEffectErrored(fiber, startTime, endTime, errors) {
  if (supportsUserTiming) {
    let name = getComponentNameFromFiber(fiber);
    if (name === null)
      return;
    console.timeStamp(
      name,
      startTime,
      endTime,
      COMPONENTS_TRACK,
      void 0,
      "error"
    );
  }
}
function logComponentEffect(fiber, startTime, endTime, selfTime, errors) {
  if (errors !== null) {
    logComponentEffectErrored(fiber, startTime, endTime, errors);
    return;
  }
  let name = getComponentNameFromFiber(fiber);
  if (name !== null && supportsUserTiming) {
    let color = selfTime < 1 ? "secondary-light" : selfTime < 100 ? "secondary" : selfTime < 500 ? "secondary-dark" : "error", debugTask = fiber._debugTask;
    console.timeStamp(
      name,
      startTime,
      endTime,
      COMPONENTS_TRACK,
      void 0,
      color
    );
  }
}
function logYieldTime(startTime, endTime) {
  if (supportsUserTiming) {
    let yieldDuration = endTime - startTime;
    if (yieldDuration < 3)
      return;
    let color = yieldDuration < 5 ? "primary-light" : yieldDuration < 10 ? "primary" : yieldDuration < 100 ? "primary-dark" : "error";
    console.timeStamp(
      "Blocked",
      startTime,
      endTime,
      COMPONENTS_TRACK,
      void 0,
      color
    );
  }
}
function logSuspendedYieldTime(startTime, endTime, suspendedFiber) {
  if (supportsUserTiming) {
    let debugTask = suspendedFiber._debugTask;
    console.timeStamp(
      "Suspended",
      startTime,
      endTime,
      COMPONENTS_TRACK,
      void 0,
      "primary-light"
    );
  }
}
function logActionYieldTime(startTime, endTime, suspendedFiber) {
  if (supportsUserTiming) {
    let debugTask = suspendedFiber._debugTask;
    console.timeStamp(
      "Action",
      startTime,
      endTime,
      COMPONENTS_TRACK,
      void 0,
      "primary-light"
    );
  }
}
function logBlockingStart(updateTime, eventTime, eventType, eventIsRepeat, isSpawnedUpdate, isPingedUpdate, renderStartTime2, lanes, debugTask, updateMethodName, updateComponentName) {
  if (supportsUserTiming) {
    if (currentTrack = "Blocking", updateTime > 0 ? updateTime > renderStartTime2 && (updateTime = renderStartTime2) : updateTime = renderStartTime2, eventTime > 0 ? eventTime > updateTime && (eventTime = updateTime) : eventTime = updateTime, eventType !== null && updateTime > eventTime) {
      let color = eventIsRepeat ? "secondary-light" : "warning";
      console.timeStamp(
        eventIsRepeat ? "Consecutive" : "Event: " + eventType,
        eventTime,
        updateTime,
        currentTrack,
        LANES_TRACK_GROUP,
        color
      );
    }
    if (renderStartTime2 > updateTime) {
      let color = isSpawnedUpdate ? "error" : includesOnlyHydrationOrOffscreenLanes(lanes) ? "tertiary-light" : "primary-light", label = isPingedUpdate ? "Promise Resolved" : isSpawnedUpdate ? "Cascading Update" : renderStartTime2 - updateTime > 5 ? "Update Blocked" : "Update";
      console.timeStamp(
        label,
        updateTime,
        renderStartTime2,
        currentTrack,
        LANES_TRACK_GROUP,
        color
      );
    }
  }
}
function logGestureStart(updateTime, eventTime, eventType, eventIsRepeat, isPingedUpdate, renderStartTime2, debugTask, updateMethodName, updateComponentName) {
  if (supportsUserTiming) {
    if (currentTrack = "Gesture", updateTime > 0 ? updateTime > renderStartTime2 && (updateTime = renderStartTime2) : updateTime = renderStartTime2, eventTime > 0 ? eventTime > updateTime && (eventTime = updateTime) : eventTime = updateTime, updateTime > eventTime && eventType !== null) {
      let color = eventIsRepeat ? "secondary-light" : "warning";
      console.timeStamp(
        eventIsRepeat ? "Consecutive" : "Event: " + eventType,
        eventTime,
        updateTime,
        currentTrack,
        LANES_TRACK_GROUP,
        color
      );
    }
    if (renderStartTime2 > updateTime) {
      let label = isPingedUpdate ? "Promise Resolved" : renderStartTime2 - updateTime > 5 ? "Gesture Blocked" : "Gesture";
      console.timeStamp(
        label,
        updateTime,
        renderStartTime2,
        currentTrack,
        LANES_TRACK_GROUP,
        "primary-light"
      );
    }
  }
}
function logTransitionStart(startTime, updateTime, eventTime, eventType, eventIsRepeat, isPingedUpdate, renderStartTime2, debugTask, updateMethodName, updateComponentName) {
  if (supportsUserTiming) {
    if (currentTrack = "Transition", updateTime > 0 ? updateTime > renderStartTime2 && (updateTime = renderStartTime2) : updateTime = renderStartTime2, startTime > 0 ? startTime > updateTime && (startTime = updateTime) : startTime = updateTime, eventTime > 0 ? eventTime > startTime && (eventTime = startTime) : eventTime = startTime, startTime > eventTime && eventType !== null) {
      let color = eventIsRepeat ? "secondary-light" : "warning";
      console.timeStamp(
        eventIsRepeat ? "Consecutive" : "Event: " + eventType,
        eventTime,
        startTime,
        currentTrack,
        LANES_TRACK_GROUP,
        color
      );
    }
    if (updateTime > startTime && console.timeStamp(
      "Action",
      startTime,
      updateTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "primary-dark"
    ), renderStartTime2 > updateTime) {
      let label = isPingedUpdate ? "Promise Resolved" : renderStartTime2 - updateTime > 5 ? "Update Blocked" : "Update";
      console.timeStamp(
        label,
        updateTime,
        renderStartTime2,
        currentTrack,
        LANES_TRACK_GROUP,
        "primary-light"
      );
    }
  }
}
function logRenderPhase(startTime, endTime, lanes, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    let color = includesOnlyHydrationOrOffscreenLanes(lanes) ? "tertiary-dark" : "primary-dark", label = includesOnlyOffscreenLanes(lanes) ? "Prepared" : includesOnlyHydrationLanes(lanes) ? "Hydrated" : "Render";
    console.timeStamp(
      label,
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      color
    );
  }
}
function logInterruptedRenderPhase(startTime, endTime, lanes, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    let color = includesOnlyHydrationOrOffscreenLanes(lanes) ? "tertiary-dark" : "primary-dark", label = includesOnlyOffscreenLanes(lanes) ? "Prewarm" : includesOnlyHydrationLanes(lanes) ? "Interrupted Hydration" : "Interrupted Render";
    console.timeStamp(
      label,
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      color
    );
  }
}
function logSuspendedRenderPhase(startTime, endTime, lanes, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    let color = includesOnlyHydrationOrOffscreenLanes(lanes) ? "tertiary-dark" : "primary-dark";
    console.timeStamp(
      "Prewarm",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      color
    );
  }
}
function logSuspendedWithDelayPhase(startTime, endTime, lanes, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    let color = includesOnlyHydrationOrOffscreenLanes(lanes) ? "tertiary-dark" : "primary-dark";
    console.timeStamp(
      "Suspended",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      color
    );
  }
}
function logRecoveredRenderPhase(startTime, endTime, lanes, recoverableErrors, hydrationFailed, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      "Recovered",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "error"
    );
  }
}
function logErroredRenderPhase(startTime, endTime, lanes, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      "Errored",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "error"
    );
  }
}
function logInconsistentRender(startTime, endTime, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      "Teared Render",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "error"
    );
  }
}
function logSuspendedCommitPhase(startTime, endTime, reason, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      reason,
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "secondary-light"
    );
  }
}
function logSuspendedViewTransitionPhase(startTime, endTime, reason, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      reason,
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "secondary-light"
    );
  }
}
function logCommitErrored(startTime, endTime, errors, passive, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      "Errored",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "error"
    );
  }
}
function logCommitPhase(startTime, endTime, errors, abortedViewTransition, debugTask) {
  if (errors !== null) {
    logCommitErrored(startTime, endTime, errors, !1, debugTask);
    return;
  }
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      abortedViewTransition ? "Commit Interrupted View Transition" : "Commit",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      abortedViewTransition ? "error" : "secondary-dark"
    );
  }
}
function logPaintYieldPhase(startTime, endTime, delayedUntilPaint, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      delayedUntilPaint ? "Waiting for Paint" : "Waiting",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "secondary-light"
    );
  }
}
function logApplyGesturePhase(startTime, endTime, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      "Create Ghost Tree",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "secondary-dark"
    );
  }
}
function logStartViewTransitionYieldPhase(startTime, endTime, abortedViewTransition, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      abortedViewTransition ? "Interrupted View Transition" : "Starting Animation",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      abortedViewTransition ? " error" : "secondary-light"
    );
  }
}
function logAnimatingPhase(startTime, endTime, debugTask) {
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      "Animating",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "secondary-dark"
    );
  }
}
function logPassiveCommitPhase(startTime, endTime, errors, debugTask) {
  if (errors !== null) {
    logCommitErrored(startTime, endTime, errors, !0, debugTask);
    return;
  }
  if (supportsUserTiming) {
    if (endTime <= startTime)
      return;
    console.timeStamp(
      "Remaining Effects",
      startTime,
      endTime,
      currentTrack,
      LANES_TRACK_GROUP,
      "secondary-dark"
    );
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberConcurrentUpdates.js
var concurrentQueues = [], concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = NoLanes;
function finishQueueingConcurrentUpdates() {
  let endIndex = concurrentQueuesIndex;
  concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = NoLanes;
  let i = 0;
  for (; i < endIndex; ) {
    let fiber = concurrentQueues[i];
    concurrentQueues[i++] = null;
    let queue = concurrentQueues[i];
    concurrentQueues[i++] = null;
    let update = concurrentQueues[i];
    concurrentQueues[i++] = null;
    let lane = concurrentQueues[i];
    if (concurrentQueues[i++] = null, queue !== null && update !== null) {
      let pending = queue.pending;
      pending === null ? update.next = update : (update.next = pending.next, pending.next = update), queue.pending = update;
    }
    lane !== NoLane && markUpdateLaneFromFiberToRoot(fiber, update, lane);
  }
}
function getConcurrentlyUpdatedLanes() {
  return concurrentlyUpdatedLanes;
}
function enqueueUpdate(fiber, queue, update, lane) {
  concurrentQueues[concurrentQueuesIndex++] = fiber, concurrentQueues[concurrentQueuesIndex++] = queue, concurrentQueues[concurrentQueuesIndex++] = update, concurrentQueues[concurrentQueuesIndex++] = lane, concurrentlyUpdatedLanes = mergeLanes(concurrentlyUpdatedLanes, lane), fiber.lanes = mergeLanes(fiber.lanes, lane);
  let alternate = fiber.alternate;
  alternate !== null && (alternate.lanes = mergeLanes(alternate.lanes, lane));
}
function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
  return enqueueUpdate(fiber, queue, update, lane), getRootForUpdatedFiber(fiber);
}
function enqueueConcurrentHookUpdateAndEagerlyBailout(fiber, queue, update) {
  enqueueUpdate(fiber, queue, update, NoLane), getWorkInProgressRoot() !== null || finishQueueingConcurrentUpdates();
}
function enqueueConcurrentClassUpdate(fiber, queue, update, lane) {
  return enqueueUpdate(fiber, queue, update, lane), getRootForUpdatedFiber(fiber);
}
function enqueueConcurrentRenderForLane(fiber, lane) {
  return enqueueUpdate(fiber, null, null, lane), getRootForUpdatedFiber(fiber);
}
function unsafe_markUpdateLaneFromFiberToRoot(sourceFiber, lane) {
  let root2 = getRootForUpdatedFiber(sourceFiber);
  return markUpdateLaneFromFiberToRoot(sourceFiber, null, lane), root2;
}
function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
  sourceFiber.lanes = mergeLanes(sourceFiber.lanes, lane);
  let alternate = sourceFiber.alternate;
  alternate !== null && (alternate.lanes = mergeLanes(alternate.lanes, lane));
  let isHidden = !1, parent = sourceFiber.return, node = sourceFiber;
  for (; parent !== null; ) {
    if (parent.childLanes = mergeLanes(parent.childLanes, lane), alternate = parent.alternate, alternate !== null && (alternate.childLanes = mergeLanes(alternate.childLanes, lane)), parent.tag === 22) {
      let offscreenInstance = parent.stateNode;
      offscreenInstance !== null && !(offscreenInstance._visibility & 1) && (isHidden = !0);
    }
    node = parent, parent = parent.return;
  }
  if (node.tag === 3) {
    let root2 = node.stateNode;
    return isHidden && update !== null && markHiddenUpdate(root2, update, lane), root2;
  }
  return null;
}
function getRootForUpdatedFiber(sourceFiber) {
  throwIfInfiniteUpdateLoopDetected(!1);
  let node = sourceFiber, parent = node.return;
  for (; parent !== null; )
    node = parent, parent = node.return;
  return node.tag === 3 ? node.stateNode : null;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberLegacyContext.js
var emptyContextObject = {}, contextStackCursor2 = createCursor(emptyContextObject), didPerformWorkStackCursor = createCursor(!1), previousContext = emptyContextObject;
function getUnmaskedContext(workInProgress2, Component, didPushOwnContextIfProvider) {
  return emptyContextObject;
}
function cacheContext(workInProgress2, unmaskedContext, maskedContext) {
  if (!!0) {
    let instance = workInProgress2.stateNode;
    instance.__reactInternalMemoizedUnmaskedChildContext = unmaskedContext, instance.__reactInternalMemoizedMaskedChildContext = maskedContext;
  }
}
function getMaskedContext(workInProgress2, unmaskedContext) {
  if (!0)
    return emptyContextObject;
  {
    let contextTypes = workInProgress2.type.contextTypes;
    if (!contextTypes)
      return emptyContextObject;
    let instance = workInProgress2.stateNode;
    if (instance && instance.__reactInternalMemoizedUnmaskedChildContext === unmaskedContext)
      return instance.__reactInternalMemoizedMaskedChildContext;
    let context = {};
    for (let key in contextTypes)
      context[key] = unmaskedContext[key];
    return instance && cacheContext(workInProgress2, unmaskedContext, context), context;
  }
}
function hasContextChanged() {
  return !1;
}
function isContextProvider(type) {
  if (!0)
    return !1;
  {
    let childContextTypes = type.childContextTypes;
    return childContextTypes != null;
  }
}
function popContext(fiber) {
  !0;
}
function popTopLevelContextObject(fiber) {
  !0;
}
function pushTopLevelContextObject(fiber, context, didChange) {
  if (!!0) {
    if (contextStackCursor2.current !== emptyContextObject)
      throw new Error(
        "Unexpected context found on stack. This error is likely caused by a bug in React. Please file an issue."
      );
    push(contextStackCursor2, context, fiber), push(didPerformWorkStackCursor, didChange, fiber);
  }
}
function processChildContext(fiber, type, parentContext) {
  if (!0)
    return parentContext;
  {
    let instance = fiber.stateNode, childContextTypes = type.childContextTypes;
    if (typeof instance.getChildContext != "function")
      return parentContext;
    let childContext = instance.getChildContext();
    for (let contextKey in childContext)
      if (!(contextKey in childContextTypes))
        throw new Error(
          `${getComponentNameFromFiber(fiber) || "Unknown"}.getChildContext(): key "${contextKey}" is not defined in childContextTypes.`
        );
    return { ...parentContext, ...childContext };
  }
}
function pushContextProvider(workInProgress2) {
  if (!0)
    return !1;
  {
    let instance = workInProgress2.stateNode, memoizedMergedChildContext = instance && instance.__reactInternalMemoizedMergedChildContext || emptyContextObject;
    return previousContext = contextStackCursor2.current, push(contextStackCursor2, memoizedMergedChildContext, workInProgress2), push(
      didPerformWorkStackCursor,
      didPerformWorkStackCursor.current,
      workInProgress2
    ), !0;
  }
}
function invalidateContextProvider(workInProgress2, type, didChange) {
  if (!!0) {
    let instance = workInProgress2.stateNode;
    if (!instance)
      throw new Error(
        "Expected to have an instance by this point. This error is likely caused by a bug in React. Please file an issue."
      );
    if (didChange) {
      let mergedContext = processChildContext(
        workInProgress2,
        type,
        previousContext
      );
      instance.__reactInternalMemoizedMergedChildContext = mergedContext, pop(didPerformWorkStackCursor, workInProgress2), pop(contextStackCursor2, workInProgress2), push(contextStackCursor2, mergedContext, workInProgress2), push(didPerformWorkStackCursor, didChange, workInProgress2);
    } else
      pop(didPerformWorkStackCursor, workInProgress2), push(didPerformWorkStackCursor, didChange, workInProgress2);
  }
}
function findCurrentUnmaskedContext(fiber) {
  if (!0)
    return emptyContextObject;
  {
    let node = fiber;
    do {
      switch (node.tag) {
        case 3:
          return node.stateNode.context;
        case 1: {
          let Component = node.type;
          if (isContextProvider(Component))
            return node.stateNode.__reactInternalMemoizedMergedChildContext;
          break;
        }
      }
      node = node.return;
    } while (node !== null);
    throw new Error(
      "Found unexpected detached subtree parent. This error is likely caused by a bug in React. Please file an issue."
    );
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberTracingMarkerComponent.js
var TransitionRoot = 0, TransitionTracingMarker = 1;
function processTransitionCallbacks(pendingTransitions, endTime, callbacks2) {
  if (!1) {
    let transitionStart = pendingTransitions.transitionStart, onTransitionStart = callbacks2.onTransitionStart;
    transitionStart !== null && onTransitionStart != null && transitionStart.forEach((transition) => {
      transition.name != null && onTransitionStart(transition.name, transition.startTime);
    });
    let markerProgress = pendingTransitions.markerProgress, onMarkerProgress = callbacks2.onMarkerProgress;
    onMarkerProgress != null && markerProgress !== null && markerProgress.forEach((markerInstance, markerName) => {
      if (markerInstance.transitions !== null) {
        let pending = (
          // $FlowFixMe[invalid-compare]
          markerInstance.pendingBoundaries !== null ? Array.from(markerInstance.pendingBoundaries.values()) : []
        );
        markerInstance.transitions.forEach((transition) => {
          transition.name != null && onMarkerProgress(
            transition.name,
            markerName,
            transition.startTime,
            endTime,
            pending
          );
        });
      }
    });
    let markerComplete = pendingTransitions.markerComplete, onMarkerComplete = callbacks2.onMarkerComplete;
    markerComplete !== null && onMarkerComplete != null && markerComplete.forEach((transitions, markerName) => {
      transitions.forEach((transition) => {
        transition.name != null && onMarkerComplete(
          transition.name,
          markerName,
          transition.startTime,
          endTime
        );
      });
    });
    let markerIncomplete = pendingTransitions.markerIncomplete, onMarkerIncomplete = callbacks2.onMarkerIncomplete;
    onMarkerIncomplete != null && markerIncomplete !== null && markerIncomplete.forEach(({ transitions, aborts }, markerName) => {
      transitions.forEach((transition) => {
        let filteredAborts = [];
        aborts.forEach((abort) => {
          switch (abort.reason) {
            case "marker": {
              filteredAborts.push({
                type: "marker",
                name: abort.name,
                endTime
              });
              break;
            }
            case "suspense": {
              filteredAborts.push({
                type: "suspense",
                name: abort.name,
                endTime
              });
              break;
            }
            default:
              break;
          }
        }), filteredAborts.length > 0 && transition.name != null && onMarkerIncomplete(
          transition.name,
          markerName,
          transition.startTime,
          filteredAborts
        );
      });
    });
    let transitionProgress = pendingTransitions.transitionProgress, onTransitionProgress = callbacks2.onTransitionProgress;
    onTransitionProgress != null && transitionProgress !== null && transitionProgress.forEach((pending, transition) => {
      transition.name != null && onTransitionProgress(
        transition.name,
        transition.startTime,
        endTime,
        Array.from(pending.values())
      );
    });
    let transitionComplete = pendingTransitions.transitionComplete, onTransitionComplete = callbacks2.onTransitionComplete;
    transitionComplete !== null && onTransitionComplete != null && transitionComplete.forEach((transition) => {
      transition.name != null && onTransitionComplete(
        transition.name,
        transition.startTime,
        endTime
      );
    });
  }
}
var markerInstanceStack = createCursor(null);
function pushRootMarkerInstance(workInProgress2) {
  if (!1) {
    let transitions = getWorkInProgressTransitions(), root2 = workInProgress2.stateNode;
    transitions !== null && transitions.forEach((transition) => {
      if (!root2.incompleteTransitions.has(transition)) {
        let markerInstance = {
          tag: TransitionRoot,
          transitions: /* @__PURE__ */ new Set([transition]),
          pendingBoundaries: null,
          aborts: null,
          name: null
        };
        root2.incompleteTransitions.set(transition, markerInstance);
      }
    });
    let markerInstances = [];
    root2.incompleteTransitions.forEach((markerInstance) => {
      markerInstances.push(markerInstance);
    }), push(markerInstanceStack, markerInstances, workInProgress2);
  }
}
function popRootMarkerInstance(workInProgress2) {
  !1;
}
function pushMarkerInstance(workInProgress2, markerInstance) {
  !1;
}
function popMarkerInstance(workInProgress2) {
  !1;
}
function getMarkerInstances() {
  return null;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiber.js
function FiberNode(tag, pendingProps, key, mode) {
  this.tag = tag, this.key = key, this.elementType = null, this.type = null, this.stateNode = null, this.return = null, this.child = null, this.sibling = null, this.index = 0, this.ref = null, this.refCleanup = null, this.pendingProps = pendingProps, this.memoizedProps = null, this.updateQueue = null, this.memoizedState = null, this.dependencies = null, this.mode = mode, this.flags = NoFlags, this.subtreeFlags = NoFlags, this.deletions = null, this.lanes = NoLanes, this.childLanes = NoLanes, this.alternate = null, !1;
}
function createFiberImplClass(tag, pendingProps, key, mode) {
  return new FiberNode(tag, pendingProps, key, mode);
}
function createFiberImplObject(tag, pendingProps, key, mode) {
  let fiber = {
    // Instance
    // tag, key - defined at the bottom as dynamic properties
    elementType: null,
    type: null,
    stateNode: null,
    // Fiber
    return: null,
    child: null,
    sibling: null,
    index: 0,
    ref: null,
    refCleanup: null,
    // pendingProps - defined at the bottom as dynamic properties
    memoizedProps: null,
    updateQueue: null,
    memoizedState: null,
    dependencies: null,
    // Effects
    flags: NoFlags,
    subtreeFlags: NoFlags,
    deletions: null,
    lanes: NoLanes,
    childLanes: NoLanes,
    alternate: null,
    // dynamic properties at the end for more efficient hermes bytecode
    tag,
    key,
    pendingProps,
    mode
  };
  return !1, fiber;
}
var createFiber = createFiberImplClass;
function shouldConstruct(Component) {
  let prototype = Component.prototype;
  return !!(prototype && prototype.isReactComponent);
}
function isSimpleFunctionComponent(type) {
  return typeof type == "function" && !shouldConstruct(type) && type.defaultProps === void 0;
}
function isFunctionClassComponent(type) {
  return shouldConstruct(type);
}
function createWorkInProgress(current3, pendingProps) {
  let workInProgress2 = current3.alternate;
  workInProgress2 === null ? (workInProgress2 = createFiber(
    current3.tag,
    pendingProps,
    current3.key,
    current3.mode
  ), workInProgress2.elementType = current3.elementType, workInProgress2.type = current3.type, workInProgress2.stateNode = current3.stateNode, workInProgress2.alternate = current3, current3.alternate = workInProgress2) : (workInProgress2.pendingProps = pendingProps, workInProgress2.type = current3.type, workInProgress2.flags = NoFlags, workInProgress2.subtreeFlags = NoFlags, workInProgress2.deletions = null, !1, !1), workInProgress2.flags = current3.flags & StaticMask, workInProgress2.childLanes = current3.childLanes, workInProgress2.lanes = current3.lanes, workInProgress2.child = current3.child, workInProgress2.memoizedProps = current3.memoizedProps, workInProgress2.memoizedState = current3.memoizedState, workInProgress2.updateQueue = current3.updateQueue;
  let currentDependencies = current3.dependencies;
  return workInProgress2.dependencies = currentDependencies === null ? null : {
    lanes: currentDependencies.lanes,
    firstContext: currentDependencies.firstContext
  }, workInProgress2.sibling = current3.sibling, workInProgress2.index = current3.index, workInProgress2.ref = current3.ref, workInProgress2.refCleanup = current3.refCleanup, !1, workInProgress2;
}
function resetWorkInProgress(workInProgress2, renderLanes2) {
  workInProgress2.flags &= StaticMask | Placement;
  let current3 = workInProgress2.alternate;
  if (current3 === null)
    workInProgress2.childLanes = NoLanes, workInProgress2.lanes = renderLanes2, workInProgress2.child = null, workInProgress2.subtreeFlags = NoFlags, workInProgress2.memoizedProps = null, workInProgress2.memoizedState = null, workInProgress2.updateQueue = null, workInProgress2.dependencies = null, workInProgress2.stateNode = null, !1;
  else {
    workInProgress2.childLanes = current3.childLanes, workInProgress2.lanes = current3.lanes, workInProgress2.child = current3.child, workInProgress2.subtreeFlags = NoFlags, workInProgress2.deletions = null, workInProgress2.memoizedProps = current3.memoizedProps, workInProgress2.memoizedState = current3.memoizedState, workInProgress2.updateQueue = current3.updateQueue, workInProgress2.type = current3.type, !1;
    let currentDependencies = current3.dependencies;
    workInProgress2.dependencies = currentDependencies === null ? null : {
      lanes: currentDependencies.lanes,
      firstContext: currentDependencies.firstContext
    }, !1;
  }
  return workInProgress2;
}
function createHostRootFiber(tag, isStrictMode) {
  let mode;
  return mode = 1, isStrictMode === !0 && (mode |= 24), !1, createFiber(3, null, null, mode);
}
function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
  let fiberTag = 0, resolvedType = type;
  if (typeof resolvedType == "function")
    shouldConstruct(resolvedType) && (fiberTag = 1);
  else if (typeof resolvedType == "string")
    if (supportsResources && supportsSingletons) {
      let hostContext = getHostContext();
      fiberTag = isHostHoistableType(type, pendingProps, hostContext) ? 26 : isHostSingletonType(type) ? 27 : 5;
    } else if (supportsResources) {
      let hostContext = getHostContext();
      fiberTag = isHostHoistableType(type, pendingProps, hostContext) ? 26 : 5;
    } else supportsSingletons ? fiberTag = isHostSingletonType(type) ? 27 : 5 : fiberTag = 5;
  else
    getTag: switch (resolvedType) {
      // $FlowFixMe[invalid-compare]
      case REACT_ACTIVITY_TYPE:
        return createFiberFromActivity(pendingProps, mode, lanes, key);
      // $FlowFixMe[invalid-compare]
      case REACT_FRAGMENT_TYPE:
        return createFiberFromFragment(pendingProps.children, mode, lanes, key);
      // $FlowFixMe[invalid-compare]
      case REACT_STRICT_MODE_TYPE:
        fiberTag = 8, mode |= 8, mode |= 16;
        break;
      // $FlowFixMe[invalid-compare]
      case REACT_PROFILER_TYPE:
        return createFiberFromProfiler(pendingProps, mode, lanes, key);
      // $FlowFixMe[invalid-compare]
      case REACT_SUSPENSE_TYPE:
        return createFiberFromSuspense(pendingProps, mode, lanes, key);
      // $FlowFixMe[invalid-compare]
      case REACT_SUSPENSE_LIST_TYPE:
        return createFiberFromSuspenseList(pendingProps, mode, lanes, key);
      // $FlowFixMe[invalid-compare]
      case REACT_LEGACY_HIDDEN_TYPE:
        if (!1)
          return createFiberFromLegacyHidden(pendingProps, mode, lanes, key);
      // $FlowFixMe[invalid-compare] -- falls through
      case REACT_VIEW_TRANSITION_TYPE:
        if (!0)
          return createFiberFromViewTransition(pendingProps, mode, lanes, key);
      // $FlowFixMe[invalid-compare] -- falls through
      case REACT_SCOPE_TYPE:
        if (!1)
          return createFiberFromScope(type, pendingProps, mode, lanes, key);
      // $FlowFixMe[invalid-compare] -- falls through
      case REACT_TRACING_MARKER_TYPE:
        if (!1)
          return createFiberFromTracingMarker(pendingProps, mode, lanes, key);
      // Fall through
      default: {
        if (typeof resolvedType == "object" && resolvedType !== null)
          switch (resolvedType.$$typeof) {
            // $FlowFixMe[invalid-compare]
            case REACT_CONTEXT_TYPE:
              fiberTag = 10;
              break getTag;
            // $FlowFixMe[invalid-compare]
            case REACT_CONSUMER_TYPE:
              fiberTag = 9;
              break getTag;
            // Fall through
            // $FlowFixMe[invalid-compare]
            case REACT_FORWARD_REF_TYPE:
              fiberTag = 11;
              break getTag;
            // $FlowFixMe[invalid-compare]
            case REACT_MEMO_TYPE:
              fiberTag = 14;
              break getTag;
            // $FlowFixMe[invalid-compare]
            case REACT_LAZY_TYPE:
              fiberTag = 16, resolvedType = null;
              break getTag;
          }
        let info = "", typeString;
        typeString = type === null ? "null" : typeof type, fiberTag = 29, pendingProps = new Error(
          `Element type is invalid: expected a string (for built-in components) or a class/function (for composite components) but got: ${typeString}.${info}`
        ), resolvedType = null;
      }
    }
  let fiber = createFiber(fiberTag, pendingProps, key, mode);
  return fiber.elementType = type, fiber.type = resolvedType, fiber.lanes = lanes, fiber;
}
function createFiberFromElement(element, mode, lanes) {
  let owner = null, type = element.type, key = element.key, pendingProps = element.props;
  return createFiberFromTypeAndProps(
    type,
    key,
    pendingProps,
    owner,
    mode,
    lanes
  );
}
function createFiberFromFragment(elements, mode, lanes, key) {
  let fiber = createFiber(7, elements, key, mode);
  return fiber.lanes = lanes, fiber;
}
function createFiberFromScope(scope, pendingProps, mode, lanes, key) {
  let fiber = createFiber(21, pendingProps, key, mode);
  return fiber.type = scope, fiber.elementType = scope, fiber.lanes = lanes, fiber;
}
function createFiberFromProfiler(pendingProps, mode, lanes, key) {
  let fiber = createFiber(12, pendingProps, key, mode | 2);
  return fiber.elementType = REACT_PROFILER_TYPE, fiber.lanes = lanes, !1, fiber;
}
function createFiberFromSuspense(pendingProps, mode, lanes, key) {
  let fiber = createFiber(13, pendingProps, key, mode);
  return fiber.elementType = REACT_SUSPENSE_TYPE, fiber.lanes = lanes, fiber;
}
function createFiberFromSuspenseList(pendingProps, mode, lanes, key) {
  let fiber = createFiber(19, pendingProps, key, mode);
  return fiber.elementType = REACT_SUSPENSE_LIST_TYPE, fiber.lanes = lanes, fiber;
}
function createFiberFromOffscreen(pendingProps, mode, lanes, key) {
  let fiber = createFiber(22, pendingProps, key, mode);
  return fiber.lanes = lanes, fiber;
}
function createFiberFromActivity(pendingProps, mode, lanes, key) {
  let fiber = createFiber(31, pendingProps, key, mode);
  return fiber.elementType = REACT_ACTIVITY_TYPE, fiber.lanes = lanes, fiber;
}
function createFiberFromViewTransition(pendingProps, mode, lanes, key) {
  mode |= 32;
  let fiber = createFiber(30, pendingProps, key, mode);
  fiber.elementType = REACT_VIEW_TRANSITION_TYPE, fiber.lanes = lanes;
  let instance = {
    autoName: null,
    paired: null,
    clones: null,
    ref: null
  };
  return fiber.stateNode = instance, fiber;
}
function createFiberFromLegacyHidden(pendingProps, mode, lanes, key) {
  let fiber = createFiber(23, pendingProps, key, mode);
  return fiber.elementType = REACT_LEGACY_HIDDEN_TYPE, fiber.lanes = lanes, fiber;
}
function createFiberFromTracingMarker(pendingProps, mode, lanes, key) {
  let fiber = createFiber(25, pendingProps, key, mode);
  fiber.elementType = REACT_TRACING_MARKER_TYPE, fiber.lanes = lanes;
  let tracingMarkerInstance = {
    tag: TransitionTracingMarker,
    transitions: null,
    pendingBoundaries: null,
    aborts: null,
    name: pendingProps.name
  };
  return fiber.stateNode = tracingMarkerInstance, fiber;
}
function createFiberFromText(content, mode, lanes) {
  let fiber = createFiber(6, content, null, mode);
  return fiber.lanes = lanes, fiber;
}
function createFiberFromDehydratedFragment(dehydratedNode) {
  let fiber = createFiber(18, null, null, 0);
  return fiber.stateNode = dehydratedNode, fiber;
}
function createFiberFromPortal(portal, mode, lanes) {
  let pendingProps = portal.children !== null ? portal.children : [], fiber = createFiber(4, pendingProps, portal.key, mode);
  return fiber.lanes = lanes, fiber.stateNode = {
    containerInfo: portal.containerInfo,
    pendingChildren: null,
    // Used by persistent updates
    implementation: portal.implementation
  }, fiber;
}
function createFiberFromThrow(error, mode, lanes) {
  let fiber = createFiber(29, error, null, mode);
  return fiber.lanes = lanes, fiber;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberShellHydration.js
function isRootDehydrated(root2) {
  return root2.current.memoizedState.isDehydrated;
}

// ../facebook/react/packages/react-reconciler/src/ReactCapturedValue.js
var CapturedStacks = /* @__PURE__ */ new WeakMap();
function createCapturedValueAtFiber(value, source) {
  if (typeof value == "object" && value !== null) {
    let existing = CapturedStacks.get(value);
    if (existing !== void 0)
      return existing;
    let captured = {
      value,
      source,
      stack: getStackByFiberInDevAndProd(source)
    };
    return CapturedStacks.set(value, captured), captured;
  } else
    return {
      value,
      source,
      stack: getStackByFiberInDevAndProd(source)
    };
}
function createCapturedValueFromError(value, stack) {
  let captured = {
    value,
    source: null,
    stack
  };
  return typeof stack == "string" && CapturedStacks.set(value, captured), captured;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberTreeContext.js
var forkStack = [], forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack = [], idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "";
function isForkedChild(workInProgress2) {
  return (workInProgress2.flags & Forked) !== NoFlags;
}
function getForksAtLevel(workInProgress2) {
  return treeForkCount;
}
function getTreeId() {
  let overflow = treeContextOverflow, idWithLeadingBit = treeContextId;
  return (idWithLeadingBit & ~getLeadingBit(idWithLeadingBit)).toString(32) + overflow;
}
function pushTreeFork(workInProgress2, totalChildren) {
  forkStack[forkStackIndex++] = treeForkCount, forkStack[forkStackIndex++] = treeForkProvider, treeForkProvider = workInProgress2, treeForkCount = totalChildren;
}
function pushTreeId(workInProgress2, totalChildren, index2) {
  idStack[idStackIndex++] = treeContextId, idStack[idStackIndex++] = treeContextOverflow, idStack[idStackIndex++] = treeContextProvider, treeContextProvider = workInProgress2;
  let baseIdWithLeadingBit = treeContextId, baseOverflow = treeContextOverflow, baseLength = getBitLength(baseIdWithLeadingBit) - 1, baseId = baseIdWithLeadingBit & ~(1 << baseLength), slot = index2 + 1, length = getBitLength(totalChildren) + baseLength;
  if (length > 30) {
    let numberOfOverflowBits = baseLength - baseLength % 5, newOverflowBits = (1 << numberOfOverflowBits) - 1, newOverflow = (baseId & newOverflowBits).toString(32), restOfBaseId = baseId >> numberOfOverflowBits, restOfBaseLength = baseLength - numberOfOverflowBits, restOfLength = getBitLength(totalChildren) + restOfBaseLength, id = slot << restOfBaseLength | restOfBaseId, overflow = newOverflow + baseOverflow;
    treeContextId = 1 << restOfLength | id, treeContextOverflow = overflow;
  } else {
    let id = slot << baseLength | baseId, overflow = baseOverflow;
    treeContextId = 1 << length | id, treeContextOverflow = overflow;
  }
}
function pushMaterializedTreeId(workInProgress2) {
  workInProgress2.return !== null && (pushTreeFork(workInProgress2, 1), pushTreeId(workInProgress2, 1, 0));
}
function getBitLength(number) {
  return 32 - clz32(number);
}
function getLeadingBit(id) {
  return 1 << getBitLength(id) - 1;
}
function popTreeContext(workInProgress2) {
  for (; workInProgress2 === treeForkProvider; )
    treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
  for (; workInProgress2 === treeContextProvider; )
    treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
}
function getSuspendedTreeContext() {
  return treeContextProvider !== null ? {
    id: treeContextId,
    overflow: treeContextOverflow
  } : null;
}
function restoreSuspendedTreeContext(workInProgress2, suspendedContext) {
  idStack[idStackIndex++] = treeContextId, idStack[idStackIndex++] = treeContextOverflow, idStack[idStackIndex++] = treeContextProvider, treeContextId = suspendedContext.id, treeContextOverflow = suspendedContext.overflow, treeContextProvider = workInProgress2;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberHydrationContext.js
var hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = !1, didSuspendOrErrorDEV = !1, hydrationDiffRootDEV = null, hydrationErrors = null, rootOrSingletonContext = !1;
function enterHydrationState(fiber) {
  if (!supportsHydration)
    return !1;
  let parentInstance = fiber.stateNode.containerInfo;
  return nextHydratableInstance = getFirstHydratableChildWithinContainer(parentInstance), hydrationParentFiber = fiber, isHydrating = !0, hydrationErrors = null, didSuspendOrErrorDEV = !1, hydrationDiffRootDEV = null, rootOrSingletonContext = !0, !0;
}
function reenterHydrationStateFromDehydratedActivityInstance(fiber, activityInstance, treeContext) {
  return supportsHydration ? (nextHydratableInstance = getFirstHydratableChildWithinActivityInstance(activityInstance), hydrationParentFiber = fiber, isHydrating = !0, hydrationErrors = null, didSuspendOrErrorDEV = !1, hydrationDiffRootDEV = null, rootOrSingletonContext = !1, treeContext !== null && restoreSuspendedTreeContext(fiber, treeContext), !0) : !1;
}
function reenterHydrationStateFromDehydratedSuspenseInstance(fiber, suspenseInstance, treeContext) {
  return supportsHydration ? (nextHydratableInstance = getFirstHydratableChildWithinSuspenseInstance(suspenseInstance), hydrationParentFiber = fiber, isHydrating = !0, hydrationErrors = null, didSuspendOrErrorDEV = !1, hydrationDiffRootDEV = null, rootOrSingletonContext = !1, treeContext !== null && restoreSuspendedTreeContext(fiber, treeContext), !0) : !1;
}
function tryHydrateInstance(fiber, nextInstance, hostContext) {
  let instance = canHydrateInstance(
    nextInstance,
    fiber.type,
    fiber.pendingProps,
    rootOrSingletonContext
  );
  return instance !== null ? (fiber.stateNode = instance, hydrationParentFiber = fiber, nextHydratableInstance = getFirstHydratableChild(instance), rootOrSingletonContext = !1, !0) : !1;
}
function tryHydrateText(fiber, nextInstance) {
  let text = fiber.pendingProps, textInstance = canHydrateTextInstance(
    nextInstance,
    text,
    // $FlowFixMe[invalid-compare]
    rootOrSingletonContext
  );
  return textInstance !== null ? (fiber.stateNode = textInstance, hydrationParentFiber = fiber, nextHydratableInstance = null, !0) : !1;
}
function tryHydrateActivity(fiber, nextInstance) {
  let activityInstance = canHydrateActivityInstance(
    // $FlowFixMe[invalid-compare]
    nextInstance,
    rootOrSingletonContext
  );
  if (activityInstance !== null) {
    let activityState = {
      dehydrated: activityInstance,
      treeContext: getSuspendedTreeContext(),
      retryLane: OffscreenLane,
      hydrationErrors: null
    };
    fiber.memoizedState = activityState;
    let dehydratedFragment = createFiberFromDehydratedFragment(activityInstance);
    dehydratedFragment.return = fiber, fiber.child = dehydratedFragment, hydrationParentFiber = fiber, nextHydratableInstance = null;
  }
  return activityInstance;
}
function tryHydrateSuspense(fiber, nextInstance) {
  let suspenseInstance = canHydrateSuspenseInstance(
    nextInstance,
    rootOrSingletonContext
  );
  if (suspenseInstance !== null) {
    let suspenseState = {
      dehydrated: suspenseInstance,
      treeContext: getSuspendedTreeContext(),
      retryLane: OffscreenLane,
      hydrationErrors: null
    };
    fiber.memoizedState = suspenseState;
    let dehydratedFragment = createFiberFromDehydratedFragment(suspenseInstance);
    dehydratedFragment.return = fiber, fiber.child = dehydratedFragment, hydrationParentFiber = fiber, nextHydratableInstance = null;
  }
  return suspenseInstance;
}
var HydrationMismatchException = new Error(
  "Hydration Mismatch Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."
);
function throwOnHydrationMismatch(fiber, fromText = !1) {
  let diff = "", error = new Error(
    `Hydration failed because the server rendered ${fromText ? "text" : "HTML"} didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:

- A server/client branch \`if (typeof window !== 'undefined')\`.
- Variable input such as \`Date.now()\` or \`Math.random()\` which changes each time it's called.
- Date formatting in a user's locale which doesn't match the server.
- External changing data without sending a snapshot of it along with the HTML.
- Invalid HTML tag nesting.

It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.

https://react.dev/link/hydration-mismatch` + diff
  );
  throw queueHydrationError(createCapturedValueAtFiber(error, fiber)), HydrationMismatchException;
}
function claimHydratableSingleton(fiber) {
  if (supportsSingletons) {
    if (!isHydrating)
      return;
    let currentRootContainer = getRootHostContainer(), currentHostContext = getHostContext(), instance = fiber.stateNode = resolveSingletonInstance(
      fiber.type,
      fiber.pendingProps,
      currentRootContainer,
      currentHostContext,
      !1
    );
    hydrationParentFiber = fiber, rootOrSingletonContext = !0, nextHydratableInstance = getFirstHydratableChildWithinSingleton(
      fiber.type,
      instance,
      nextHydratableInstance
    );
  }
}
function tryToClaimNextHydratableInstance(fiber) {
  if (!isHydrating)
    return;
  let currentHostContext = getHostContext(), shouldKeepWarning = validateHydratableInstance(
    fiber.type,
    fiber.pendingProps,
    currentHostContext
  ), nextInstance = nextHydratableInstance;
  (!nextInstance || !tryHydrateInstance(fiber, nextInstance, currentHostContext)) && (shouldKeepWarning && void 0, throwOnHydrationMismatch(fiber));
}
function tryToClaimNextHydratableTextInstance(fiber) {
  if (!isHydrating)
    return;
  let text = fiber.pendingProps, shouldKeepWarning = !0, currentHostContext = getHostContext();
  shouldKeepWarning = validateHydratableTextInstance(text, currentHostContext);
  let nextInstance = nextHydratableInstance;
  (!nextInstance || !tryHydrateText(fiber, nextInstance)) && (shouldKeepWarning && void 0, throwOnHydrationMismatch(fiber));
}
function claimNextHydratableActivityInstance(fiber) {
  let nextInstance = nextHydratableInstance, activityInstance = nextInstance ? tryHydrateActivity(fiber, nextInstance) : null;
  if (activityInstance === null)
    throw throwOnHydrationMismatch(fiber);
  return activityInstance;
}
function claimNextHydratableSuspenseInstance(fiber) {
  let nextInstance = nextHydratableInstance, suspenseInstance = nextInstance ? tryHydrateSuspense(fiber, nextInstance) : null;
  if (suspenseInstance === null)
    throw throwOnHydrationMismatch(fiber);
  return suspenseInstance;
}
function tryToClaimNextHydratableFormMarkerInstance(fiber) {
  if (!isHydrating)
    return !1;
  if (nextHydratableInstance) {
    let markerInstance = canHydrateFormStateMarker(
      nextHydratableInstance,
      rootOrSingletonContext
    );
    if (markerInstance)
      return nextHydratableInstance = getNextHydratableSibling(markerInstance), isFormStateMarkerMatching(markerInstance);
  }
  return throwOnHydrationMismatch(fiber), !1;
}
function prepareToHydrateHostInstance(fiber, hostContext) {
  if (!supportsHydration)
    throw new Error(
      "Expected prepareToHydrateHostInstance() to never be called. This error is likely caused by a bug in React. Please file an issue."
    );
  let instance = fiber.stateNode;
  hydrateInstance(
    instance,
    fiber.type,
    fiber.memoizedProps,
    hostContext,
    fiber
  ) || throwOnHydrationMismatch(fiber, !0);
}
function prepareToHydrateHostTextInstance(fiber) {
  if (!supportsHydration)
    throw new Error(
      "Expected prepareToHydrateHostTextInstance() to never be called. This error is likely caused by a bug in React. Please file an issue."
    );
  let textInstance = fiber.stateNode, textContent = fiber.memoizedProps, shouldWarnIfMismatchDev = !didSuspendOrErrorDEV, parentProps = null, returnFiber = hydrationParentFiber;
  if (returnFiber !== null)
    switch (returnFiber.tag) {
      case 3:
        break;
      case 27:
      case 5: {
        parentProps = returnFiber.memoizedProps;
        break;
      }
    }
  hydrateTextInstance(
    textInstance,
    textContent,
    fiber,
    parentProps
  ) || throwOnHydrationMismatch(fiber, !0);
}
function prepareToHydrateHostActivityInstance(fiber) {
  if (!supportsHydration)
    throw new Error(
      "Expected prepareToHydrateHostActivityInstance() to never be called. This error is likely caused by a bug in React. Please file an issue."
    );
  let activityState = fiber.memoizedState, activityInstance = activityState !== null ? activityState.dehydrated : null;
  if (!activityInstance)
    throw new Error(
      "Expected to have a hydrated activity instance. This error is likely caused by a bug in React. Please file an issue."
    );
  hydrateActivityInstance(activityInstance, fiber);
}
function prepareToHydrateHostSuspenseInstance(fiber) {
  if (!supportsHydration)
    throw new Error(
      "Expected prepareToHydrateHostSuspenseInstance() to never be called. This error is likely caused by a bug in React. Please file an issue."
    );
  let suspenseState = fiber.memoizedState, suspenseInstance = suspenseState !== null ? suspenseState.dehydrated : null;
  if (!suspenseInstance)
    throw new Error(
      "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
    );
  hydrateSuspenseInstance(suspenseInstance, fiber);
}
function skipPastDehydratedActivityInstance(fiber) {
  let activityState = fiber.memoizedState, activityInstance = activityState !== null ? activityState.dehydrated : null;
  if (!activityInstance)
    throw new Error(
      "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
    );
  return getNextHydratableInstanceAfterActivityInstance(activityInstance);
}
function skipPastDehydratedSuspenseInstance(fiber) {
  if (!supportsHydration)
    throw new Error(
      "Expected skipPastDehydratedSuspenseInstance() to never be called. This error is likely caused by a bug in React. Please file an issue."
    );
  let suspenseState = fiber.memoizedState, suspenseInstance = suspenseState !== null ? suspenseState.dehydrated : null;
  if (!suspenseInstance)
    throw new Error(
      "Expected to have a hydrated suspense instance. This error is likely caused by a bug in React. Please file an issue."
    );
  return getNextHydratableInstanceAfterSuspenseInstance(suspenseInstance);
}
function popToNextHostParent(fiber) {
  for (hydrationParentFiber = fiber.return; hydrationParentFiber; )
    switch (hydrationParentFiber.tag) {
      case 5:
      case 31:
      case 13:
        rootOrSingletonContext = !1;
        return;
      case 27:
      case 3:
        rootOrSingletonContext = !0;
        return;
      default:
        hydrationParentFiber = hydrationParentFiber.return;
    }
}
function popHydrationState(fiber) {
  if (!supportsHydration || fiber !== hydrationParentFiber)
    return !1;
  if (!isHydrating)
    return popToNextHostParent(fiber), isHydrating = !0, !1;
  let tag = fiber.tag;
  return supportsSingletons ? tag !== 3 && tag !== 27 && !(tag === 5 && (!shouldDeleteUnhydratedTailInstances(fiber.type) || shouldSetTextContent(fiber.type, fiber.memoizedProps))) && nextHydratableInstance && throwOnHydrationMismatch(fiber) : tag !== 3 && (tag !== 5 || shouldDeleteUnhydratedTailInstances(fiber.type) && !shouldSetTextContent(fiber.type, fiber.memoizedProps)) && nextHydratableInstance && throwOnHydrationMismatch(fiber), popToNextHostParent(fiber), tag === 13 ? nextHydratableInstance = skipPastDehydratedSuspenseInstance(fiber) : tag === 31 ? nextHydratableInstance = skipPastDehydratedActivityInstance(fiber) : supportsSingletons && tag === 27 ? nextHydratableInstance = getNextHydratableSiblingAfterSingleton(
    fiber.type,
    nextHydratableInstance
  ) : nextHydratableInstance = hydrationParentFiber ? getNextHydratableSibling(fiber.stateNode) : null, !0;
}
function resetHydrationState() {
  supportsHydration && (hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = !1, didSuspendOrErrorDEV = !1);
}
function popHydrationStateOnInterruptedWork(fiber) {
  if (supportsHydration && fiber === hydrationParentFiber) {
    if (!isHydrating) {
      popToNextHostParent(fiber), isHydrating = !0;
      return;
    }
    popToNextHostParent(fiber), fiber.tag === 5 && fiber.stateNode != null && (nextHydratableInstance = fiber.stateNode);
  }
}
function upgradeHydrationErrorsToRecoverable() {
  let queuedErrors = hydrationErrors;
  return queuedErrors !== null && (queueRecoverableErrors(queuedErrors), hydrationErrors = null), queuedErrors;
}
function getIsHydrating2() {
  return isHydrating;
}
function queueHydrationError(error) {
  hydrationErrors === null ? hydrationErrors = [error] : hydrationErrors.push(error);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberNewContext.js
var valueCursor = createCursor(null);
var currentlyRenderingFiber = null, lastContextDependency = null;
function resetContextDependencies() {
  currentlyRenderingFiber = null, lastContextDependency = null;
}
function pushProvider(providerFiber, context, nextValue) {
  isPrimaryRenderer ? (push(valueCursor, context._currentValue, providerFiber), context._currentValue = nextValue) : (push(valueCursor, context._currentValue2, providerFiber), context._currentValue2 = nextValue);
}
function popProvider(context, providerFiber) {
  let currentValue = valueCursor.current;
  isPrimaryRenderer ? context._currentValue = currentValue : context._currentValue2 = currentValue, pop(valueCursor, providerFiber);
}
function scheduleContextWorkOnParentPath(parent, renderLanes2, propagationRoot) {
  let node = parent;
  for (; node !== null; ) {
    let alternate = node.alternate;
    if (isSubsetOfLanes(node.childLanes, renderLanes2) ? alternate !== null && !isSubsetOfLanes(alternate.childLanes, renderLanes2) && (alternate.childLanes = mergeLanes(alternate.childLanes, renderLanes2)) : (node.childLanes = mergeLanes(node.childLanes, renderLanes2), alternate !== null && (alternate.childLanes = mergeLanes(alternate.childLanes, renderLanes2))), node === propagationRoot)
      break;
    node = node.return;
  }
}
function propagateContextChange(workInProgress2, context, renderLanes2) {
  propagateContextChanges(
    workInProgress2,
    [context],
    renderLanes2,
    !0
  );
}
function propagateContextChanges(workInProgress2, contexts, renderLanes2, forcePropagateEntireTree) {
  let fiber = workInProgress2.child;
  for (fiber !== null && (fiber.return = workInProgress2); fiber !== null; ) {
    let nextFiber, list = fiber.dependencies;
    if (list !== null) {
      nextFiber = fiber.child;
      let dep = list.firstContext;
      findChangedDep: for (; dep !== null; ) {
        let dependency = dep, consumer = fiber;
        for (let i = 0; i < contexts.length; i++) {
          let context = contexts[i];
          if (dependency.context === context) {
            consumer.lanes = mergeLanes(consumer.lanes, renderLanes2);
            let alternate = consumer.alternate;
            alternate !== null && (alternate.lanes = mergeLanes(alternate.lanes, renderLanes2)), scheduleContextWorkOnParentPath(
              consumer.return,
              renderLanes2,
              workInProgress2
            ), forcePropagateEntireTree || (nextFiber = null);
            break findChangedDep;
          }
        }
        dep = dependency.next;
      }
    } else if (fiber.tag === 18) {
      let parentSuspense = fiber.return;
      if (parentSuspense === null)
        throw new Error(
          "We just came from a parent so we must have had a parent. This is a bug in React."
        );
      parentSuspense.lanes = mergeLanes(parentSuspense.lanes, renderLanes2);
      let alternate = parentSuspense.alternate;
      alternate !== null && (alternate.lanes = mergeLanes(alternate.lanes, renderLanes2)), scheduleContextWorkOnParentPath(
        parentSuspense,
        renderLanes2,
        workInProgress2
      ), nextFiber = null;
    } else if (fiber.tag === 13 && fiber.memoizedState !== null && fiber.memoizedState.dehydrated === null) {
      fiber.lanes = mergeLanes(fiber.lanes, renderLanes2);
      let alternate = fiber.alternate;
      alternate !== null && (alternate.lanes = mergeLanes(alternate.lanes, renderLanes2)), scheduleContextWorkOnParentPath(
        fiber.return,
        renderLanes2,
        workInProgress2
      );
      let primaryChildFragment = fiber.child;
      primaryChildFragment !== null ? nextFiber = primaryChildFragment.sibling : nextFiber = null;
    } else
      nextFiber = fiber.child;
    if (nextFiber !== null)
      nextFiber.return = fiber;
    else
      for (nextFiber = fiber; nextFiber !== null; ) {
        if (nextFiber === workInProgress2) {
          nextFiber = null;
          break;
        }
        let sibling = nextFiber.sibling;
        if (sibling !== null) {
          sibling.return = nextFiber.return, nextFiber = sibling;
          break;
        }
        nextFiber = nextFiber.return;
      }
    fiber = nextFiber;
  }
}
function lazilyPropagateParentContextChanges(current3, workInProgress2, renderLanes2) {
  return propagateParentContextChanges(
    current3,
    workInProgress2,
    renderLanes2,
    !1
  );
}
function propagateParentContextChangesToDeferredTree(current3, workInProgress2, renderLanes2) {
  propagateParentContextChanges(
    current3,
    workInProgress2,
    renderLanes2,
    !0
  );
}
function propagateParentContextChanges(current3, workInProgress2, renderLanes2, forcePropagateEntireTree) {
  let contexts = null, parent = workInProgress2, isInsidePropagationBailout = !1;
  for (; parent !== null; ) {
    if (!isInsidePropagationBailout) {
      if ((parent.flags & NeedsPropagation) !== NoFlags)
        isInsidePropagationBailout = !0;
      else if ((parent.flags & DidPropagateContext) !== NoFlags)
        break;
    }
    if (parent.tag === 10) {
      let currentParent = parent.alternate;
      if (currentParent === null)
        throw new Error("Should have a current fiber. This is a bug in React.");
      let oldProps = currentParent.memoizedProps;
      if (oldProps !== null) {
        let context = parent.type, newValue = parent.pendingProps.value, oldValue = oldProps.value;
        objectIs_default(newValue, oldValue) || (contexts !== null ? contexts.push(context) : contexts = [context]);
      }
    } else if (parent === getHostTransitionProvider()) {
      let currentParent = parent.alternate;
      if (currentParent === null)
        throw new Error("Should have a current fiber. This is a bug in React.");
      let oldState = currentParent.memoizedState.memoizedState, newState = parent.memoizedState.memoizedState;
      oldState !== newState && (contexts !== null ? contexts.push(HostTransitionContext) : contexts = [HostTransitionContext]);
    }
    parent = parent.return;
  }
  return contexts !== null && propagateContextChanges(
    workInProgress2,
    contexts,
    renderLanes2,
    forcePropagateEntireTree
  ), workInProgress2.flags |= DidPropagateContext, contexts !== null;
}
function checkIfContextChanged(currentDependencies) {
  let dependency = currentDependencies.firstContext;
  for (; dependency !== null; ) {
    let context = dependency.context, newValue = isPrimaryRenderer ? context._currentValue : context._currentValue2, oldValue = dependency.memoizedValue;
    if (!objectIs_default(newValue, oldValue))
      return !0;
    dependency = dependency.next;
  }
  return !1;
}
function prepareToReadContext(workInProgress2, renderLanes2) {
  currentlyRenderingFiber = workInProgress2, lastContextDependency = null;
  let dependencies = workInProgress2.dependencies;
  dependencies !== null && (dependencies.firstContext = null);
}
function readContext(context) {
  return readContextForConsumer(currentlyRenderingFiber, context);
}
function readContextDuringReconciliation(consumer, context, renderLanes2) {
  return currentlyRenderingFiber === null && prepareToReadContext(consumer, renderLanes2), readContextForConsumer(consumer, context);
}
function readContextForConsumer(consumer, context) {
  let value = isPrimaryRenderer ? context._currentValue : context._currentValue2, contextItem = {
    context,
    memoizedValue: value,
    next: null
  };
  if (lastContextDependency === null) {
    if (consumer === null)
      throw new Error(
        "Context can only be read while React is rendering. In classes, you can read it in the render method or getDerivedStateFromProps. In function components, you can read it directly in the function body, but not inside Hooks like useReducer() or useMemo()."
      );
    lastContextDependency = contextItem, consumer.dependencies = // $FlowFixMe[incompatible-type]
    {
      lanes: NoLanes,
      firstContext: contextItem
    }, consumer.flags |= NeedsPropagation;
  } else
    lastContextDependency = lastContextDependency.next = contextItem;
  return value;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberCacheComponent.js
var AbortControllerLocal = typeof AbortController < "u" ? AbortController : (
  // $FlowFixMe[incompatible-type]
  // $FlowFixMe[missing-this-annot]
  function() {
    let listeners = [], signal = this.signal = {
      aborted: !1,
      addEventListener: (type, listener) => {
        listeners.push(listener);
      }
    };
    this.abort = () => {
      signal.aborted = !0, listeners.forEach((listener) => listener());
    };
  }
), {
  unstable_scheduleCallback: scheduleCallback2,
  unstable_NormalPriority: NormalPriority3
} = scheduler_exports, CacheContext = {
  $$typeof: REACT_CONTEXT_TYPE,
  // We don't use Consumer/Provider for Cache components. So we'll cheat.
  Consumer: null,
  Provider: null,
  // We'll initialize these at the root.
  _currentValue: null,
  _currentValue2: null,
  _threadCount: 0
};
function createCache() {
  return {
    controller: new AbortControllerLocal(),
    data: /* @__PURE__ */ new Map(),
    refCount: 0
  };
}
function retainCache(cache) {
  cache.refCount++;
}
function releaseCache(cache) {
  cache.refCount--, cache.refCount === 0 && scheduleCallback2(NormalPriority3, () => {
    cache.controller.abort();
  });
}
function pushCacheProvider(workInProgress2, cache) {
  pushProvider(workInProgress2, CacheContext, cache);
}
function popCacheProvider(workInProgress2, cache) {
  popProvider(CacheContext, workInProgress2);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberTransitionTypes.js
function queueTransitionTypes(root2, transitionTypes) {
  if (includesTransitionLane(root2.pendingLanes)) {
    let queued = root2.transitionTypes;
    queued === null && (queued = root2.transitionTypes = []);
    for (let i = 0; i < transitionTypes.length; i++) {
      let transitionType = transitionTypes[i];
      queued.indexOf(transitionType) === -1 && queued.push(transitionType);
    }
  }
}
var entangledTransitionTypes = null;
function entangleAsyncTransitionTypes(transitionTypes) {
  if (!0) {
    let queued = entangledTransitionTypes;
    queued === null && (queued = entangledTransitionTypes = []);
    for (let i = 0; i < transitionTypes.length; i++) {
      let transitionType = transitionTypes[i];
      queued.indexOf(transitionType) === -1 && queued.push(transitionType);
    }
  }
}
function clearEntangledAsyncTransitionTypes() {
  entangledTransitionTypes = null;
}
function claimQueuedTransitionTypes(root2) {
  let claimed = root2.transitionTypes;
  return root2.transitionTypes = null, claimed;
}

// ../facebook/react/packages/react-reconciler/src/ReactProfilerTimer.js
var { unstable_now: now2 } = scheduler_exports, createTask = (name) => null;
var SPAWNED_UPDATE = 1, PINGED_UPDATE = 2, renderStartTime = -0, commitStartTime = -0, commitEndTime = -0, commitErrors = null, profilerStartTime = -1.1, profilerEffectDuration = -0, componentEffectDuration = -0, componentEffectStartTime = -1.1, componentEffectEndTime = -1.1, componentEffectErrors = null, componentEffectSpawnedUpdate = !1, blockingClampTime = -0, blockingUpdateTime = -1.1, blockingUpdateTask = null, blockingUpdateType = 0, blockingUpdateMethodName = null, blockingUpdateComponentName = null, blockingEventTime = -1.1, blockingEventType = null, blockingEventRepeatTime = -1.1, blockingSuspendedTime = -1.1, gestureClampTime = -0, gestureUpdateTime = -1.1, gestureUpdateTask = null, gestureUpdateType = 0, gestureUpdateMethodName = null, gestureUpdateComponentName = null, gestureEventTime = -1.1, gestureEventType = null, gestureEventRepeatTime = -1.1, gestureSuspendedTime = -1.1, transitionClampTime = -0, transitionStartTime = -1.1, transitionUpdateTime = -1.1, transitionUpdateType = 0, transitionUpdateTask = null, transitionUpdateMethodName = null, transitionUpdateComponentName = null, transitionEventTime = -1.1, transitionEventType = null, transitionEventRepeatTime = -1.1, transitionSuspendedTime = -1.1, retryClampTime = -0, idleClampTime = -0, animatingLanes = NoLanes, animatingTask = null, yieldReason = 0, yieldStartTime = -1.1;
function startYieldTimer(reason) {
  !!1 || !!0 || (yieldStartTime = now2(), yieldReason = reason);
}
function startUpdateTimerByLane(lane, method, fiber) {
  if (!(!!1 || !!0)) {
    if (isGestureRender(lane)) {
      if (gestureUpdateTime < 0) {
        gestureUpdateTime = now2(), gestureUpdateTask = createTask(method), gestureUpdateMethodName = method;
        let newEventTime = resolveEventTimeStamp(), newEventType = resolveEventType();
        (newEventTime !== gestureEventRepeatTime || newEventType !== gestureEventType) && (gestureEventRepeatTime = -1.1), gestureEventTime = newEventTime, gestureEventType = newEventType;
      }
    } else if (isBlockingLane(lane)) {
      if (blockingUpdateTime < 0) {
        blockingUpdateTime = now2(), blockingUpdateTask = createTask(method), blockingUpdateMethodName = method, isAlreadyRendering() && (componentEffectSpawnedUpdate = !0, blockingUpdateType = SPAWNED_UPDATE);
        let newEventTime = resolveEventTimeStamp(), newEventType = resolveEventType();
        newEventTime !== blockingEventRepeatTime || newEventType !== blockingEventType ? blockingEventRepeatTime = -1.1 : newEventType !== null && (blockingUpdateType = SPAWNED_UPDATE), blockingEventTime = newEventTime, blockingEventType = newEventType;
      }
    } else if (isTransitionLane(lane) && transitionUpdateTime < 0 && (transitionUpdateTime = now2(), transitionUpdateTask = createTask(method), transitionUpdateMethodName = method, transitionStartTime < 0)) {
      let newEventTime = resolveEventTimeStamp(), newEventType = resolveEventType();
      (newEventTime !== transitionEventRepeatTime || newEventType !== transitionEventType) && (transitionEventRepeatTime = -1.1), transitionEventTime = newEventTime, transitionEventType = newEventType;
    }
  }
}
function startHostActionTimer(fiber) {
  if (!(!!1 || !!0)) {
    if (blockingUpdateTime < 0) {
      blockingUpdateTime = now2(), blockingUpdateTask = null, isAlreadyRendering() && (blockingUpdateType = SPAWNED_UPDATE);
      let newEventTime = resolveEventTimeStamp(), newEventType = resolveEventType();
      newEventTime !== blockingEventRepeatTime || newEventType !== blockingEventType ? blockingEventRepeatTime = -1.1 : newEventType !== null && (blockingUpdateType = SPAWNED_UPDATE), blockingEventTime = newEventTime, blockingEventType = newEventType;
    }
    if (transitionUpdateTime < 0 && (transitionUpdateTime = now2(), transitionUpdateTask = null, transitionStartTime < 0)) {
      let newEventTime = resolveEventTimeStamp(), newEventType = resolveEventType();
      (newEventTime !== transitionEventRepeatTime || newEventType !== transitionEventType) && (transitionEventRepeatTime = -1.1), transitionEventTime = newEventTime, transitionEventType = newEventType;
    }
  }
}
function startPingTimerByLanes(lanes) {
  !!1 || !!0 || (isGestureRender(lanes) ? gestureUpdateTime < 0 && (gestureClampTime = gestureUpdateTime = now2(), gestureUpdateTask = createTask("Promise Resolved"), gestureUpdateType = PINGED_UPDATE) : includesBlockingLane(lanes) ? blockingUpdateTime < 0 && (blockingClampTime = blockingUpdateTime = now2(), blockingUpdateTask = createTask("Promise Resolved"), blockingUpdateType = PINGED_UPDATE) : includesTransitionLane(lanes) && transitionUpdateTime < 0 && (transitionClampTime = transitionUpdateTime = now2(), transitionUpdateTask = createTask("Promise Resolved"), transitionUpdateType = PINGED_UPDATE));
}
function trackSuspendedTime(lanes, renderEndTime) {
  !!1 || !!0 || (isGestureRender(lanes) ? gestureSuspendedTime = renderEndTime : includesBlockingLane(lanes) ? blockingSuspendedTime = renderEndTime : includesTransitionLane(lanes) && (transitionSuspendedTime = renderEndTime));
}
function clearBlockingTimers() {
  blockingUpdateTime = -1.1, blockingUpdateType = 0, blockingUpdateMethodName = null, blockingUpdateComponentName = null, blockingSuspendedTime = -1.1, blockingEventRepeatTime = blockingEventTime, blockingEventTime = -1.1, blockingClampTime = now2();
}
function startAsyncTransitionTimer() {
  if (!(!!1 || !!0) && transitionStartTime < 0 && transitionUpdateTime < 0) {
    transitionStartTime = now2();
    let newEventTime = resolveEventTimeStamp(), newEventType = resolveEventType();
    (newEventTime !== transitionEventRepeatTime || newEventType !== transitionEventType) && (transitionEventRepeatTime = -1.1), transitionEventTime = newEventTime, transitionEventType = newEventType;
  }
}
function hasScheduledTransitionWork() {
  return transitionUpdateTime > -1;
}
function clearAsyncTransitionTimer() {
  transitionStartTime = -1.1;
}
function clearTransitionTimers() {
  transitionStartTime = -1.1, transitionUpdateTime = -1.1, transitionUpdateType = 0, transitionSuspendedTime = -1.1, transitionEventRepeatTime = transitionEventTime, transitionEventTime = -1.1, transitionClampTime = now2();
}
function clearGestureTimers() {
  gestureUpdateTime = -1.1, gestureUpdateType = 0, gestureSuspendedTime = -1.1, gestureEventRepeatTime = gestureEventTime, gestureEventTime = -1.1, gestureClampTime = now2();
}
function clearGestureUpdates() {
  gestureUpdateTime = -1.1, gestureUpdateType = 0, gestureSuspendedTime = -1.1, gestureEventRepeatTime = gestureEventTime, gestureEventTime = -1.1;
}
function clampBlockingTimers(finalTime) {
  !!1 || !!0 || (blockingClampTime = finalTime);
}
function clampGestureTimers(finalTime) {
  !!1 || !!0 || (gestureClampTime = finalTime);
}
function clampTransitionTimers(finalTime) {
  !!1 || !!0 || (transitionClampTime = finalTime);
}
function clampRetryTimers(finalTime) {
  !!1 || !!0 || (retryClampTime = finalTime);
}
function clampIdleTimers(finalTime) {
  !!1 || !!0 || (idleClampTime = finalTime);
}
function pushNestedEffectDurations() {
  if (!!1 || !!1)
    return 0;
  let prevEffectDuration = profilerEffectDuration;
  return profilerEffectDuration = 0, prevEffectDuration;
}
function popNestedEffectDurations(prevEffectDuration) {
  if (!!1 || !!1)
    return 0;
  let elapsedTime = profilerEffectDuration;
  return profilerEffectDuration = prevEffectDuration, elapsedTime;
}
function bubbleNestedEffectDurations(prevEffectDuration) {
  if (!!1 || !!1)
    return 0;
  let elapsedTime = profilerEffectDuration;
  return profilerEffectDuration += prevEffectDuration, elapsedTime;
}
function resetComponentEffectTimers() {
  !!1 || !!1 || (componentEffectStartTime = -1.1, componentEffectEndTime = -1.1);
}
function pushComponentEffectStart() {
  if (!!1 || !!1)
    return 0;
  let prevEffectStart = componentEffectStartTime;
  return componentEffectStartTime = -1.1, prevEffectStart;
}
function popComponentEffectStart(prevEffectStart) {
  !!1 || !!1 || prevEffectStart >= 0 && (componentEffectStartTime = prevEffectStart);
}
function pushComponentEffectDuration() {
  if (!!1 || !!1)
    return 0;
  let prevEffectDuration = componentEffectDuration;
  return componentEffectDuration = -0, prevEffectDuration;
}
function popComponentEffectDuration(prevEffectDuration) {
  !!1 || !!1 || prevEffectDuration >= 0 && (componentEffectDuration = prevEffectDuration);
}
function pushComponentEffectErrors() {
  if (!!1 || !!1)
    return null;
  let prevErrors = componentEffectErrors;
  return componentEffectErrors = null, prevErrors;
}
function popComponentEffectErrors(prevErrors) {
  !!1 || !!1 || (componentEffectErrors = prevErrors);
}
function pushComponentEffectDidSpawnUpdate() {
  if (!!1 || !!1)
    return !1;
  let prev = componentEffectSpawnedUpdate;
  return componentEffectSpawnedUpdate = !1, prev;
}
function popComponentEffectDidSpawnUpdate(previousValue) {
  !!1 || !!1 || (componentEffectSpawnedUpdate = previousValue);
}
var currentUpdateIsNested = !1, nestedUpdateScheduled = !1;
function isCurrentUpdateNested() {
  return currentUpdateIsNested;
}
function markNestedUpdateScheduled() {
  !1;
}
function resetNestedUpdateFlag() {
  !1;
}
function syncNestedUpdateFlag() {
  !1;
}
function recordRenderTime() {
  !!1 || !!0 || (renderStartTime = now2());
}
function recordCommitTime() {
  !1;
}
function recordCommitEndTime() {
  !1;
}
function startProfilerTimer(fiber) {
  !1;
}
function stopProfilerTimerIfRunning(fiber) {
  !1;
}
function stopProfilerTimerIfRunningAndRecordDuration(fiber) {
  if (!1) {
    let elapsedTime = now2() - profilerStartTime;
    fiber.actualDuration += elapsedTime, fiber.selfBaseDuration = elapsedTime, profilerStartTime = -1;
  }
}
function stopProfilerTimerIfRunningAndRecordIncompleteDuration(fiber) {
  if (!1) {
    let elapsedTime = now2() - profilerStartTime;
    fiber.actualDuration += elapsedTime, profilerStartTime = -1;
  }
}
function recordEffectDuration(fiber) {
  if (!(!!1 || !!1) && profilerStartTime >= 0) {
    let endTime = now2(), elapsedTime = endTime - profilerStartTime;
    profilerStartTime = -1, profilerEffectDuration += elapsedTime, componentEffectDuration += elapsedTime, componentEffectEndTime = endTime;
  }
}
function recordEffectError(errorInfo) {
  !!1 || !!1 || (componentEffectErrors === null && (componentEffectErrors = []), componentEffectErrors.push(errorInfo), commitErrors === null && (commitErrors = []), commitErrors.push(errorInfo));
}
function resetCommitErrors() {
  commitErrors = null;
}
function startEffectTimer() {
  !!1 || !!1 || (profilerStartTime = now2(), componentEffectStartTime < 0 && (componentEffectStartTime = profilerStartTime));
}
function transferActualDuration(fiber) {
  let child = fiber.child;
  for (; child; )
    fiber.actualDuration += child.actualDuration, child = child.sibling;
}
function startAnimating(lanes) {
  animatingLanes |= lanes, animatingTask = null;
}
function stopAnimating(lanes) {
  animatingLanes &= ~lanes, animatingTask = null;
}
function trackAnimatingTask(task) {
  animatingTask === null && (animatingTask = task);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberAsyncAction.js
var currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = NoLane, currentEntangledActionThenable = null, isomorphicDefaultTransitionIndicator, pendingIsomorphicIndicator = null, pendingEntangledRoots = 0, needsIsomorphicIndicator = !1;
function entangleAsyncAction(transition, thenable) {
  if (currentEntangledListeners === null) {
    let entangledListeners = currentEntangledListeners = [];
    currentEntangledPendingCount = 0, currentEntangledLane = requestTransitionLane(transition), currentEntangledActionThenable = {
      status: "pending",
      value: void 0,
      then(resolve) {
        entangledListeners.push(resolve);
      }
    }, !1;
  }
  return currentEntangledPendingCount++, thenable.then(pingEngtangledActionScope, pingEngtangledActionScope), thenable;
}
function pingEngtangledActionScope() {
  if (--currentEntangledPendingCount === 0 && (!1, clearEntangledAsyncTransitionTypes(), pendingEntangledRoots === 0 && stopIsomorphicDefaultIndicator(), currentEntangledListeners !== null)) {
    if (currentEntangledActionThenable !== null) {
      let fulfilledThenable = currentEntangledActionThenable;
      fulfilledThenable.status = "fulfilled";
    }
    let listeners = currentEntangledListeners;
    currentEntangledListeners = null, currentEntangledLane = NoLane, currentEntangledActionThenable = null, needsIsomorphicIndicator = !1;
    for (let i = 0; i < listeners.length; i++) {
      let listener = listeners[i];
      listener();
    }
  }
}
function chainThenableValue(thenable, result) {
  let listeners = [], thenableWithOverride = {
    status: "pending",
    value: null,
    reason: null,
    then(resolve) {
      listeners.push(resolve);
    }
  };
  return thenable.then(
    (value) => {
      let fulfilledThenable = thenableWithOverride;
      fulfilledThenable.status = "fulfilled", fulfilledThenable.value = result;
      for (let i = 0; i < listeners.length; i++) {
        let listener = listeners[i];
        listener(result);
      }
    },
    (error) => {
      let rejectedThenable = thenableWithOverride;
      rejectedThenable.status = "rejected", rejectedThenable.reason = error;
      for (let i = 0; i < listeners.length; i++) {
        let listener = listeners[i];
        listener(void 0);
      }
    }
  ), thenableWithOverride;
}
function peekEntangledActionLane() {
  return currentEntangledLane;
}
function peekEntangledActionThenable() {
  return currentEntangledActionThenable;
}
function registerDefaultIndicator(onDefaultTransitionIndicator) {
  !1;
}
function startIsomorphicDefaultIndicatorIfNeeded() {
  if (!1)
    try {
      pendingIsomorphicIndicator = isomorphicDefaultTransitionIndicator() || noop;
    } catch (x) {
      pendingIsomorphicIndicator = noop, reportGlobalError_default(x);
    }
}
function stopIsomorphicDefaultIndicator() {
  if (!1) {
    let cleanup = pendingIsomorphicIndicator;
    pendingIsomorphicIndicator = null, cleanup();
  }
}
function releaseIsomorphicIndicator() {
  --pendingEntangledRoots === 0 && stopIsomorphicDefaultIndicator();
}
function hasOngoingIsomorphicIndicator() {
  return pendingIsomorphicIndicator !== null;
}
function retainIsomorphicIndicator() {
  return pendingEntangledRoots++, releaseIsomorphicIndicator;
}
function markIsomorphicIndicatorHandled() {
  needsIsomorphicIndicator = !1;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberGestureScheduler.js
function scheduleGesture(root2, provider) {
  let prev = root2.pendingGestures;
  for (; prev !== null; ) {
    if (prev.provider === provider)
      return prev;
    let next = prev.next;
    if (next === null)
      break;
    prev = next;
  }
  let gesture = {
    provider,
    count: 0,
    rangeStart: 0,
    // Uninitialized
    rangeEnd: 100,
    // Uninitialized
    types: null,
    running: null,
    commit: null,
    committing: !1,
    revertLane: NoLane,
    // Starts uninitialized.
    prev,
    next: null
  };
  return prev === null ? root2.pendingGestures = gesture : prev.next = gesture, ensureRootIsScheduled(root2), gesture;
}
function startScheduledGesture(root2, gestureTimeline, gestureOptions, transitionTypes) {
  let rangeStart = gestureOptions && gestureOptions.rangeStart != null ? gestureOptions.rangeStart : getCurrentGestureOffset(gestureTimeline), rangeEnd = gestureOptions && gestureOptions.rangeEnd != null ? gestureOptions.rangeEnd : rangeStart < 50 ? 100 : 0, prev = root2.pendingGestures;
  for (; prev !== null; ) {
    if (prev.provider === gestureTimeline) {
      if (prev.count++, prev.rangeStart = rangeStart, prev.rangeEnd = rangeEnd, transitionTypes !== null) {
        let scheduledTypes = prev.types;
        scheduledTypes === null && (scheduledTypes = prev.types = []);
        for (let i = 0; i < transitionTypes.length; i++) {
          let transitionType = transitionTypes[i];
          scheduledTypes.indexOf(transitionType) === -1 && scheduledTypes.push(transitionType);
        }
      }
      return prev;
    }
    let next = prev.next;
    if (next === null)
      break;
    prev = next;
  }
  return null;
}
function cancelScheduledGesture(root2, gesture) {
  if (gesture.revertLane !== NoLane) {
    let entangledLanes = gesture.revertLane | requestTransitionLane(null);
    markRootEntangled(root2, entangledLanes);
  }
  if (gesture.count--, gesture.count === 0) {
    let shouldCommit, finalOffset = getCurrentGestureOffset(gesture.provider), rangeStart = gesture.rangeStart, rangeEnd = gesture.rangeEnd;
    rangeStart < rangeEnd ? shouldCommit = finalOffset > rangeStart + (rangeEnd - rangeStart) / 2 : shouldCommit = finalOffset < rangeEnd + (rangeStart - rangeEnd) / 2;
    let runningTransition = gesture.running;
    if (runningTransition !== null && shouldCommit) {
      if (gesture.committing = !0, root2.pendingGestures === gesture) {
        let commitCallback = gesture.commit;
        commitCallback !== null ? (gesture.commit = null, commitCallback()) : pingGestureRoot(root2);
      }
    } else if (gesture.prev === null) {
      if (root2.pendingGestures === gesture) {
        root2.pendingGestures = gesture.next;
        let remainingLanes = root2.pendingLanes;
        root2.pendingGestures === null && (remainingLanes &= ~GestureLane), markRootFinished(
          root2,
          GestureLane,
          remainingLanes,
          NoLane,
          NoLane,
          NoLanes
        ), restartGestureRoot(root2);
      }
      gesture.running = null, runningTransition !== null && stopViewTransition(runningTransition);
    } else
      gesture.prev.next = gesture.next, gesture.next !== null && (gesture.next.prev = gesture.prev), gesture.prev = null, gesture.next = null;
  }
}
function stopCommittedGesture(root2) {
  let committedGesture = root2.pendingGestures;
  if (committedGesture !== null) {
    committedGesture.committing = !1;
    let nextGesture = committedGesture.next;
    nextGesture === null ? root2.pendingLanes &= ~GestureLane : nextGesture.prev = null, root2.pendingGestures = nextGesture;
    let runningTransition = committedGesture.running;
    runningTransition !== null && (committedGesture.running = null, stopViewTransition(runningTransition));
  }
}
function scheduleGestureCommit(gesture, callback) {
  return gesture.commit = callback, function() {
    gesture.commit = null;
  };
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberTransition.js
var prevOnStartTransitionFinish = ReactSharedInternalsClient_default.S;
ReactSharedInternalsClient_default.S = function(transition, returnValue) {
  if (markTransitionStarted(), typeof returnValue == "object" && returnValue !== null && typeof returnValue.then == "function" && (startAsyncTransitionTimer(), entangleAsyncAction(transition, returnValue)), !0) {
    if (entangledTransitionTypes !== null) {
      let root2 = firstScheduledRoot;
      for (; root2 !== null; )
        queueTransitionTypes(root2, entangledTransitionTypes), root2 = root2.next;
    }
    let transitionTypes = transition.types;
    if (transitionTypes !== null) {
      let root2 = firstScheduledRoot;
      for (; root2 !== null; )
        queueTransitionTypes(root2, transitionTypes), root2 = root2.next;
      peekEntangledActionLane() !== NoLane && entangleAsyncTransitionTypes(transitionTypes);
    }
  }
  prevOnStartTransitionFinish !== null && prevOnStartTransitionFinish(transition, returnValue);
};
function chainGestureCancellation(root2, scheduledGesture, prevCancel) {
  return function() {
    scheduledGesture !== null && cancelScheduledGesture(root2, scheduledGesture), prevCancel !== null && prevCancel();
  };
}
if (!1) {
  let prevOnStartGestureTransitionFinish = ReactSharedInternalsClient_default.G;
  ReactSharedInternalsClient_default.G = function(transition, provider, options) {
    let cancel = null;
    prevOnStartGestureTransitionFinish !== null && (cancel = prevOnStartGestureTransitionFinish(
      transition,
      provider,
      options
    ));
    let root2 = firstScheduledRoot;
    for (; root2 !== null; ) {
      let scheduledGesture = startScheduledGesture(
        root2,
        provider,
        options,
        transition.types
      );
      scheduledGesture !== null && (cancel = chainGestureCancellation(root2, scheduledGesture, cancel)), root2 = root2.next;
    }
    return cancel !== null ? cancel : function() {
    };
  };
}
function requestCurrentTransition() {
  return ReactSharedInternalsClient_default.T;
}
var resumedCache = createCursor(null), transitionStack = createCursor(null);
function peekCacheFromPool() {
  let cacheResumedFromPreviousRender = resumedCache.current;
  return cacheResumedFromPreviousRender !== null ? cacheResumedFromPreviousRender : getWorkInProgressRoot().pooledCache;
}
function requestCacheFromPool(renderLanes2) {
  let cacheFromPool = peekCacheFromPool();
  if (cacheFromPool !== null)
    return cacheFromPool;
  let root2 = getWorkInProgressRoot(), freshCache = createCache();
  return root2.pooledCache = freshCache, retainCache(freshCache), freshCache !== null && (root2.pooledCacheLanes |= renderLanes2), freshCache;
}
function pushRootTransition(workInProgress2, root2, renderLanes2) {
  if (!1) {
    let rootTransitions = getWorkInProgressTransitions();
    push(transitionStack, rootTransitions, workInProgress2);
  }
}
function popRootTransition(workInProgress2, root2, renderLanes2) {
  !1;
}
function pushTransition(offscreenWorkInProgress, prevCachePool, newTransitions) {
  prevCachePool === null ? push(resumedCache, resumedCache.current, offscreenWorkInProgress) : push(resumedCache, prevCachePool.pool, offscreenWorkInProgress), !1;
}
function popTransition(workInProgress2, current3) {
  current3 !== null && (!1, pop(resumedCache, workInProgress2));
}
function getPendingTransitions() {
  return null;
}
function getSuspendedCache() {
  let cacheFromPool = peekCacheFromPool();
  return cacheFromPool === null ? null : {
    // We must also save the parent, so that when we resume we can detect
    // a refresh.
    // $FlowFixMe[constant-condition]
    parent: isPrimaryRenderer ? CacheContext._currentValue : CacheContext._currentValue2,
    pool: cacheFromPool
  };
}
function getOffscreenDeferredCache() {
  let cacheFromPool = peekCacheFromPool();
  return cacheFromPool === null ? null : {
    // We must also store the parent, so that when we resume we can detect
    // a refresh.
    // $FlowFixMe[constant-condition]
    parent: isPrimaryRenderer ? CacheContext._currentValue : CacheContext._currentValue2,
    pool: cacheFromPool
  };
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberThenable.js
var SuspenseException = new Error(
  "Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`."
), SuspenseyCommitException = new Error(
  "Suspense Exception: This is not a real error, and should not leak into userspace. If you're seeing this, it's likely a bug in React."
), SuspenseActionException = new Error(
  "Suspense Exception: This is not a real error! It's an implementation detail of `useActionState` to interrupt the current render. You must either rethrow it immediately, or move the `useActionState` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary."
), noopSuspenseyCommitThenable = {
  then() {
  }
};
function createThenableState() {
  return [];
}
function isThenableResolved(thenable) {
  let status = thenable.status;
  return status === "fulfilled" || status === "rejected";
}
function trackUsedThenable(thenableState3, thenable, index2, fiber) {
  let trackedThenables = thenableState3, previous = trackedThenables[index2];
  switch (previous === void 0 ? trackedThenables.push(thenable) : previous !== thenable && (thenable.then(noop, noop), thenable = previous), thenable.status) {
    case "fulfilled":
      return thenable.value;
    case "rejected": {
      let rejectedError = thenable.reason;
      throw checkIfUseWrappedInAsyncCatch(rejectedError), rejectedError === void 0 && !("reason" in thenable) ? new Error(
        "A rejected Promise was passed to React without a `reason` property. React threw a generic error from where the Promise was used to assist in identifying the problematic Promise. Make sure that instrumented Promises correctly set the `reason` property when setting `status` to `'rejected'`."
      ) : rejectedError;
    }
    default: {
      if (typeof thenable.status == "string")
        thenable.then(noop, noop);
      else {
        let root2 = getWorkInProgressRoot();
        if (root2 !== null && root2.shellSuspendCounter > 100)
          throw new Error(
            "An unknown Component is an async Client Component. Only Server Components can be async at the moment. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server."
          );
        let pendingThenable = thenable;
        pendingThenable.status = "pending", pendingThenable.then(
          (fulfilledValue) => {
            if (thenable.status === "pending") {
              let fulfilledThenable = thenable;
              fulfilledThenable.status = "fulfilled", fulfilledThenable.value = fulfilledValue;
            }
          },
          (error) => {
            if (thenable.status === "pending") {
              let rejectedThenable = thenable;
              rejectedThenable.status = "rejected", rejectedThenable.reason = error;
            }
          }
        );
      }
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected": {
          let rejectedError = thenable.reason;
          throw checkIfUseWrappedInAsyncCatch(rejectedError), rejectedError;
        }
      }
      throw suspendedThenable = thenable, SuspenseException;
    }
  }
}
function suspendCommit() {
  throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
}
function resolveLazy(lazyType) {
  try {
    let payload = lazyType._payload, init = lazyType._init;
    return init(payload);
  } catch (x) {
    throw x !== null && typeof x == "object" && typeof x.then == "function" ? (suspendedThenable = x, SuspenseException) : x;
  }
}
var suspendedThenable = null;
function getSuspendedThenable() {
  if (suspendedThenable === null)
    throw new Error(
      "Expected a suspended thenable. This is a bug in React. Please file an issue."
    );
  let thenable = suspendedThenable;
  return suspendedThenable = null, thenable;
}
function checkIfUseWrappedInAsyncCatch(rejectedReason) {
  if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException)
    throw new Error(
      "Hooks are not supported inside an async component. This error is often caused by accidentally adding `'use client'` to a module that was originally written for the server."
    );
}

// ../facebook/react/packages/react-reconciler/src/ReactChildFiber.js
var thenableState = null, thenableIndexCounter = 0, currentDebugInfo = null;
function pushDebugInfo(debugInfo) {
  return null;
}
function getCurrentDebugTask() {
  return null;
}
function unwrapThenable(thenable) {
  let index2 = thenableIndexCounter;
  return thenableIndexCounter += 1, thenableState === null && (thenableState = createThenableState()), trackUsedThenable(thenableState, thenable, index2, null);
}
function coerceRef(workInProgress2, element) {
  let refProp = element.props.ref;
  workInProgress2.ref = refProp !== void 0 ? refProp : null;
}
function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
  if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE)
    throw new Error(
      `A React Element from an older version of React was rendered. This is not supported. It can happen if:
- Multiple copies of the "react" package is used.
- A library pre-bundled an old copy of "react" or "react/jsx-runtime".
- A compiler tries to "inline" JSX instead of using the runtime.`
    );
  let childString = Object.prototype.toString.call(newChild);
  throw new Error(
    `Objects are not valid as a React child (found: ${childString === "[object Object]" ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : childString}). If you meant to render a collection of children, use an array instead.`
  );
}
function throwOnInvalidObjectType(returnFiber, newChild) {
  let debugTask = getCurrentDebugTask();
  throwOnInvalidObjectTypeImpl(returnFiber, newChild);
}
function createChildReconciler(shouldTrackSideEffects) {
  function deleteChild(returnFiber, childToDelete) {
    if (!shouldTrackSideEffects)
      return;
    let deletions = returnFiber.deletions;
    deletions === null ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= ChildDeletion) : deletions.push(childToDelete);
  }
  function deleteRemainingChildren(returnFiber, currentFirstChild) {
    if (!shouldTrackSideEffects)
      return null;
    let childToDelete = currentFirstChild;
    for (; childToDelete !== null; )
      deleteChild(returnFiber, childToDelete), childToDelete = childToDelete.sibling;
    return null;
  }
  function mapRemainingChildren(currentFirstChild) {
    let existingChildren = /* @__PURE__ */ new Map(), existingChild = currentFirstChild;
    for (; existingChild !== null; )
      existingChild.key === null ? existingChildren.set(existingChild.index, existingChild) : existingChildren.set(existingChild.key, existingChild), existingChild = existingChild.sibling;
    return existingChildren;
  }
  function useFiber(fiber, pendingProps) {
    let clone = createWorkInProgress(fiber, pendingProps);
    return clone.index = 0, clone.sibling = null, clone;
  }
  function placeChild(newFiber, lastPlacedIndex, newIndex) {
    if (newFiber.index = newIndex, !shouldTrackSideEffects)
      return newFiber.flags |= Forked, lastPlacedIndex;
    let current3 = newFiber.alternate;
    if (current3 !== null) {
      let oldIndex = current3.index;
      return oldIndex < lastPlacedIndex ? (newFiber.flags |= Placement, lastPlacedIndex) : oldIndex;
    } else
      return newFiber.flags |= Placement | PlacementDEV, lastPlacedIndex;
  }
  function placeSingleChild(newFiber) {
    return shouldTrackSideEffects && newFiber.alternate === null && (newFiber.flags |= Placement | PlacementDEV), newFiber;
  }
  function updateTextNode(returnFiber, current3, textContent, lanes) {
    if (current3 === null || current3.tag !== 6) {
      let created = createFiberFromText(textContent, returnFiber.mode, lanes);
      return created.return = returnFiber, created;
    } else {
      let existing = useFiber(current3, textContent);
      return existing.return = returnFiber, existing;
    }
  }
  function updateElement(returnFiber, current3, element, lanes) {
    let elementType = element.type;
    if (elementType === REACT_FRAGMENT_TYPE) {
      let updated = updateFragment2(
        returnFiber,
        current3,
        element.props.children,
        lanes,
        element.key
      );
      return coerceRef(updated, element), updated;
    }
    if (current3 !== null && (current3.elementType === elementType || // Lazy types should reconcile their resolved type.
    // We need to do this after the Hot Reloading check above,
    // because hot reloading has different semantics than prod because
    // it doesn't resuspend. So we can't let the call below suspend.
    typeof elementType == "object" && elementType !== null && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current3.type)) {
      let existing = useFiber(current3, element.props);
      return coerceRef(existing, element), existing.return = returnFiber, existing;
    }
    let created = createFiberFromElement(element, returnFiber.mode, lanes);
    return coerceRef(created, element), created.return = returnFiber, created;
  }
  function updatePortal(returnFiber, current3, portal, lanes) {
    if (current3 === null || current3.tag !== 4 || current3.stateNode.containerInfo !== portal.containerInfo || current3.stateNode.implementation !== portal.implementation) {
      let created = createFiberFromPortal(portal, returnFiber.mode, lanes);
      return created.return = returnFiber, created;
    } else {
      let existing = useFiber(current3, portal.children || []);
      return !1, existing.return = returnFiber, existing;
    }
  }
  function updateFragment2(returnFiber, current3, fragment, lanes, key) {
    if (current3 === null || current3.tag !== 7) {
      let created = createFiberFromFragment(
        fragment,
        returnFiber.mode,
        lanes,
        key
      );
      return created.return = returnFiber, created;
    } else {
      let existing = useFiber(current3, fragment);
      return !1, existing.return = returnFiber, existing;
    }
  }
  function createChild(returnFiber, newChild, lanes) {
    if (typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint") {
      let created = createFiberFromText(
        // $FlowFixMe[unsafe-addition] Flow doesn't want us to use `+` operator with string and bigint
        "" + newChild,
        returnFiber.mode,
        lanes
      );
      return created.return = returnFiber, created;
    }
    if (typeof newChild == "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE: {
          let created = createFiberFromElement(
            newChild,
            returnFiber.mode,
            lanes
          );
          return coerceRef(created, newChild), created.return = returnFiber, created;
        }
        case REACT_PORTAL_TYPE: {
          let created = createFiberFromPortal(
            newChild,
            returnFiber.mode,
            lanes
          );
          return created.return = returnFiber, created;
        }
        case REACT_LAZY_TYPE: {
          let prevDebugInfo = pushDebugInfo(newChild._debugInfo), resolvedChild = resolveLazy(newChild), created = createChild(returnFiber, resolvedChild, lanes);
          return currentDebugInfo = prevDebugInfo, created;
        }
      }
      if (isArray_default(newChild) || getIteratorFn(newChild) || !1) {
        let created = createFiberFromFragment(
          newChild,
          returnFiber.mode,
          lanes,
          null
        );
        return created.return = returnFiber, created;
      }
      if (typeof newChild.then == "function") {
        let thenable = newChild, prevDebugInfo = pushDebugInfo(newChild._debugInfo), created = createChild(
          returnFiber,
          unwrapThenable(thenable),
          lanes
        );
        return currentDebugInfo = prevDebugInfo, created;
      }
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return createChild(
          returnFiber,
          readContextDuringReconciliation(returnFiber, newChild, lanes),
          lanes
        );
      throwOnInvalidObjectType(returnFiber, newChild);
    }
    return null;
  }
  function updateSlot(returnFiber, oldFiber, newChild, lanes) {
    let key = oldFiber !== null ? oldFiber.key : null;
    if (typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint")
      return key !== null ? null : updateTextNode(
        returnFiber,
        oldFiber,
        // $FlowFixMe[unsafe-addition] Flow doesn't want us to use `+` operator with string and bigint
        "" + newChild,
        lanes
      );
    if (typeof newChild == "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE:
          if (
            // If the old child was an optimisticKey, then we'd normally consider that a match,
            // but instead, we'll bail to return null from the slot which will bail to slow path.
            // That's to ensure that if the new key has a match elsewhere in the list, then that
            // takes precedence over assuming the identity of an optimistic slot.
            newChild.key === key
          ) {
            let prevDebugInfo = pushDebugInfo(newChild._debugInfo), updated = updateElement(
              returnFiber,
              oldFiber,
              newChild,
              lanes
            );
            return currentDebugInfo = prevDebugInfo, updated;
          } else
            return null;
        case REACT_PORTAL_TYPE:
          return (
            // If the old child was an optimisticKey, then we'd normally consider that a match,
            // but instead, we'll bail to return null from the slot which will bail to slow path.
            // That's to ensure that if the new key has a match elsewhere in the list, then that
            // takes precedence over assuming the identity of an optimistic slot.
            newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null
          );
        case REACT_LAZY_TYPE: {
          let prevDebugInfo = pushDebugInfo(newChild._debugInfo), resolvedChild = resolveLazy(newChild), updated = updateSlot(
            returnFiber,
            oldFiber,
            resolvedChild,
            lanes
          );
          return currentDebugInfo = prevDebugInfo, updated;
        }
      }
      if (isArray_default(newChild) || getIteratorFn(newChild) || !1) {
        if (key !== null)
          return null;
        let prevDebugInfo = pushDebugInfo(newChild._debugInfo), updated = updateFragment2(
          returnFiber,
          oldFiber,
          newChild,
          lanes,
          null
        );
        return currentDebugInfo = prevDebugInfo, updated;
      }
      if (typeof newChild.then == "function") {
        let thenable = newChild, prevDebugInfo = pushDebugInfo(thenable._debugInfo), updated = updateSlot(
          returnFiber,
          oldFiber,
          unwrapThenable(thenable),
          lanes
        );
        return currentDebugInfo = prevDebugInfo, updated;
      }
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return updateSlot(
          returnFiber,
          oldFiber,
          readContextDuringReconciliation(returnFiber, newChild, lanes),
          lanes
        );
      throwOnInvalidObjectType(returnFiber, newChild);
    }
    return null;
  }
  function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
    if (typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint") {
      let matchedFiber = existingChildren.get(newIdx) || null;
      return updateTextNode(
        returnFiber,
        matchedFiber,
        // $FlowFixMe[unsafe-addition] Flow doesn't want us to use `+` operator with string and bigint
        "" + newChild,
        lanes
      );
    }
    if (typeof newChild == "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE: {
          let matchedFiber = existingChildren.get(
            newChild.key === null ? newIdx : newChild.key
          ) || !1 || null, prevDebugInfo = pushDebugInfo(newChild._debugInfo), updated = updateElement(
            returnFiber,
            matchedFiber,
            newChild,
            lanes
          );
          return currentDebugInfo = prevDebugInfo, updated;
        }
        case REACT_PORTAL_TYPE: {
          let matchedFiber = existingChildren.get(
            newChild.key === null ? newIdx : newChild.key
          ) || !1 || null;
          return updatePortal(returnFiber, matchedFiber, newChild, lanes);
        }
        case REACT_LAZY_TYPE: {
          let prevDebugInfo = pushDebugInfo(newChild._debugInfo), resolvedChild = resolveLazy(newChild), updated = updateFromMap(
            existingChildren,
            returnFiber,
            newIdx,
            resolvedChild,
            lanes
          );
          return currentDebugInfo = prevDebugInfo, updated;
        }
      }
      if (isArray_default(newChild) || getIteratorFn(newChild) || !1) {
        let matchedFiber = existingChildren.get(newIdx) || null, prevDebugInfo = pushDebugInfo(newChild._debugInfo), updated = updateFragment2(
          returnFiber,
          matchedFiber,
          newChild,
          lanes,
          null
        );
        return currentDebugInfo = prevDebugInfo, updated;
      }
      if (typeof newChild.then == "function") {
        let thenable = newChild, prevDebugInfo = pushDebugInfo(thenable._debugInfo), updated = updateFromMap(
          existingChildren,
          returnFiber,
          newIdx,
          unwrapThenable(thenable),
          lanes
        );
        return currentDebugInfo = prevDebugInfo, updated;
      }
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return updateFromMap(
          existingChildren,
          returnFiber,
          newIdx,
          readContextDuringReconciliation(returnFiber, newChild, lanes),
          lanes
        );
      throwOnInvalidObjectType(returnFiber, newChild);
    }
    return null;
  }
  function warnOnInvalidKey(returnFiber, workInProgress2, child, knownKeys) {
    return knownKeys;
  }
  function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
    let knownKeys = null, resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, lastPlacedIndex = 0, newIdx = 0, nextOldFiber = null;
    for (; oldFiber !== null && newIdx < newChildren.length; newIdx++) {
      oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
      let newFiber = updateSlot(
        returnFiber,
        oldFiber,
        newChildren[newIdx],
        lanes
      );
      if (newFiber === null) {
        oldFiber === null && (oldFiber = nextOldFiber);
        break;
      }
      shouldTrackSideEffects && oldFiber && newFiber.alternate === null && deleteChild(returnFiber, oldFiber), lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber, oldFiber = nextOldFiber;
    }
    if (newIdx === newChildren.length)
      return deleteRemainingChildren(returnFiber, oldFiber), getIsHydrating2() && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
    if (oldFiber === null) {
      for (; newIdx < newChildren.length; newIdx++) {
        let newFiber = createChild(returnFiber, newChildren[newIdx], lanes);
        newFiber !== null && (lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber);
      }
      return getIsHydrating2() && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
    }
    let existingChildren = mapRemainingChildren(oldFiber);
    for (; newIdx < newChildren.length; newIdx++) {
      let newFiber = updateFromMap(
        existingChildren,
        returnFiber,
        newIdx,
        newChildren[newIdx],
        lanes
      );
      if (newFiber !== null) {
        if (shouldTrackSideEffects) {
          let currentFiber = newFiber.alternate;
          currentFiber !== null && existingChildren.delete(
            currentFiber.key === null ? newIdx : currentFiber.key
          );
        }
        lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber;
      }
    }
    return shouldTrackSideEffects && existingChildren.forEach((child) => deleteChild(returnFiber, child)), getIsHydrating2() && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
  }
  function reconcileChildrenIteratable(returnFiber, currentFirstChild, newChildrenIterable, lanes) {
    let iteratorFn = getIteratorFn(newChildrenIterable);
    if (typeof iteratorFn != "function")
      throw new Error(
        "An object is not an iterable. This error is likely caused by a bug in React. Please file an issue."
      );
    let newChildren = iteratorFn.call(newChildrenIterable);
    return reconcileChildrenIterator(
      returnFiber,
      currentFirstChild,
      newChildren,
      lanes
    );
  }
  function reconcileChildrenAsyncIteratable(returnFiber, currentFirstChild, newChildrenIterable, lanes) {
    let newChildren = newChildrenIterable[ASYNC_ITERATOR]();
    if (newChildren == null)
      throw new Error("An iterable object provided no iterator.");
    return reconcileChildrenIterator(
      returnFiber,
      currentFirstChild,
      {
        next() {
          return unwrapThenable(newChildren.next());
        }
      },
      lanes
    );
  }
  function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
    if (newChildren == null)
      throw new Error("An iterable object provided no iterator.");
    let resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, lastPlacedIndex = 0, newIdx = 0, nextOldFiber = null, knownKeys = null, step = newChildren.next();
    for (; oldFiber !== null && !step.done; newIdx++, step = newChildren.next()) {
      oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
      let newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
      if (newFiber === null) {
        oldFiber === null && (oldFiber = nextOldFiber);
        break;
      }
      shouldTrackSideEffects && oldFiber && newFiber.alternate === null && deleteChild(returnFiber, oldFiber), lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber, oldFiber = nextOldFiber;
    }
    if (step.done)
      return deleteRemainingChildren(returnFiber, oldFiber), getIsHydrating2() && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
    if (oldFiber === null) {
      for (; !step.done; newIdx++, step = newChildren.next()) {
        let newFiber = createChild(returnFiber, step.value, lanes);
        newFiber !== null && (lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber);
      }
      return getIsHydrating2() && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
    }
    let existingChildren = mapRemainingChildren(oldFiber);
    for (; !step.done; newIdx++, step = newChildren.next()) {
      let newFiber = updateFromMap(
        existingChildren,
        returnFiber,
        newIdx,
        step.value,
        lanes
      );
      if (newFiber !== null) {
        if (shouldTrackSideEffects) {
          let currentFiber = newFiber.alternate;
          currentFiber !== null && existingChildren.delete(
            currentFiber.key === null ? newIdx : currentFiber.key
          );
        }
        lastPlacedIndex = placeChild(newFiber, lastPlacedIndex, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber;
      }
    }
    return shouldTrackSideEffects && existingChildren.forEach((child) => deleteChild(returnFiber, child)), getIsHydrating2() && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
  }
  function reconcileSingleTextNode(returnFiber, currentFirstChild, textContent, lanes) {
    if (currentFirstChild !== null && currentFirstChild.tag === 6) {
      deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
      let existing = useFiber(currentFirstChild, textContent);
      return existing.return = returnFiber, existing;
    }
    deleteRemainingChildren(returnFiber, currentFirstChild);
    let created = createFiberFromText(textContent, returnFiber.mode, lanes);
    return created.return = returnFiber, created;
  }
  function reconcileSingleElement(returnFiber, currentFirstChild, element, lanes) {
    let key = element.key, child = currentFirstChild;
    for (; child !== null; ) {
      if (child.key === key || !1) {
        let elementType = element.type;
        if (elementType === REACT_FRAGMENT_TYPE) {
          if (child.tag === 7) {
            deleteRemainingChildren(returnFiber, child.sibling);
            let existing = useFiber(child, element.props.children);
            return !1, coerceRef(existing, element), existing.return = returnFiber, existing;
          }
        } else if (child.elementType === elementType || // Lazy types should reconcile their resolved type.
        // We need to do this after the Hot Reloading check above,
        // because hot reloading has different semantics than prod because
        // it doesn't resuspend. So we can't let the call below suspend.
        typeof elementType == "object" && elementType !== null && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === child.type) {
          deleteRemainingChildren(returnFiber, child.sibling);
          let existing = useFiber(child, element.props);
          return !1, coerceRef(existing, element), existing.return = returnFiber, existing;
        }
        deleteRemainingChildren(returnFiber, child);
        break;
      } else
        deleteChild(returnFiber, child);
      child = child.sibling;
    }
    if (element.type === REACT_FRAGMENT_TYPE) {
      let created = createFiberFromFragment(
        element.props.children,
        returnFiber.mode,
        lanes,
        element.key
      );
      return coerceRef(created, element), created.return = returnFiber, created;
    } else {
      let created = createFiberFromElement(element, returnFiber.mode, lanes);
      return coerceRef(created, element), created.return = returnFiber, created;
    }
  }
  function reconcileSinglePortal(returnFiber, currentFirstChild, portal, lanes) {
    let key = portal.key, child = currentFirstChild;
    for (; child !== null; ) {
      if (child.key === key || !1)
        if (child.tag === 4 && child.stateNode.containerInfo === portal.containerInfo && child.stateNode.implementation === portal.implementation) {
          deleteRemainingChildren(returnFiber, child.sibling);
          let existing = useFiber(child, portal.children || []);
          return !1, existing.return = returnFiber, existing;
        } else {
          deleteRemainingChildren(returnFiber, child);
          break;
        }
      else
        deleteChild(returnFiber, child);
      child = child.sibling;
    }
    let created = createFiberFromPortal(portal, returnFiber.mode, lanes);
    return created.return = returnFiber, created;
  }
  function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
    if (typeof newChild == "object" && newChild !== null && newChild.type === REACT_FRAGMENT_TYPE && newChild.key === null && (!!0 || newChild.props.ref === void 0) && (newChild = newChild.props.children), typeof newChild == "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE: {
          let prevDebugInfo = pushDebugInfo(newChild._debugInfo), firstChild = placeSingleChild(
            reconcileSingleElement(
              returnFiber,
              currentFirstChild,
              newChild,
              lanes
            )
          );
          return currentDebugInfo = prevDebugInfo, firstChild;
        }
        case REACT_PORTAL_TYPE:
          return placeSingleChild(
            reconcileSinglePortal(
              returnFiber,
              currentFirstChild,
              newChild,
              lanes
            )
          );
        case REACT_LAZY_TYPE: {
          let prevDebugInfo = pushDebugInfo(newChild._debugInfo), result = resolveLazy(newChild), firstChild = reconcileChildFibersImpl(
            returnFiber,
            currentFirstChild,
            result,
            lanes
          );
          return currentDebugInfo = prevDebugInfo, firstChild;
        }
      }
      if (isArray_default(newChild))
        return reconcileChildrenArray(
          returnFiber,
          currentFirstChild,
          newChild,
          lanes
        );
      if (getIteratorFn(newChild))
        return reconcileChildrenIteratable(
          returnFiber,
          currentFirstChild,
          newChild,
          lanes
        );
      if (!1)
        return reconcileChildrenAsyncIteratable(
          returnFiber,
          currentFirstChild,
          newChild,
          lanes
        );
      if (typeof newChild.then == "function") {
        let thenable = newChild, prevDebugInfo = pushDebugInfo(thenable._debugInfo), firstChild = reconcileChildFibersImpl(
          returnFiber,
          currentFirstChild,
          unwrapThenable(thenable),
          lanes
        );
        return currentDebugInfo = prevDebugInfo, firstChild;
      }
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return reconcileChildFibersImpl(
          returnFiber,
          currentFirstChild,
          readContextDuringReconciliation(returnFiber, newChild, lanes),
          lanes
        );
      throwOnInvalidObjectType(returnFiber, newChild);
    }
    return typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint" ? placeSingleChild(
      reconcileSingleTextNode(
        returnFiber,
        currentFirstChild,
        // $FlowFixMe[unsafe-addition] Flow doesn't want us to use `+` operator with string and bigint
        "" + newChild,
        lanes
      )
    ) : deleteRemainingChildren(returnFiber, currentFirstChild);
  }
  function reconcileChildFibers2(returnFiber, currentFirstChild, newChild, lanes) {
    let prevDebugInfo = currentDebugInfo;
    currentDebugInfo = null;
    try {
      thenableIndexCounter = 0;
      let firstChildFiber = reconcileChildFibersImpl(
        returnFiber,
        currentFirstChild,
        newChild,
        lanes
      );
      return thenableState = null, firstChildFiber;
    } catch (x) {
      if (x === SuspenseException || x === SuspenseActionException || !!0 && (returnFiber.mode & 1) === 0 && typeof x == "object" && x !== null && typeof x.then == "function")
        throw x;
      let throwFiber = createFiberFromThrow(x, returnFiber.mode, lanes);
      return throwFiber.return = returnFiber, throwFiber;
    } finally {
      currentDebugInfo = prevDebugInfo;
    }
  }
  return reconcileChildFibers2;
}
var reconcileChildFibers = createChildReconciler(!0), mountChildFibers = createChildReconciler(!1);
function resetChildReconcilerOnUnwind() {
  thenableState = null, thenableIndexCounter = 0;
}
function cloneChildFibers(current3, workInProgress2) {
  if (current3 !== null && workInProgress2.child !== current3.child)
    throw new Error("Resuming work not yet implemented.");
  if (workInProgress2.child === null)
    return;
  let currentChild = workInProgress2.child, newChild = createWorkInProgress(currentChild, currentChild.pendingProps);
  for (workInProgress2.child = newChild, newChild.return = workInProgress2; currentChild.sibling !== null; )
    currentChild = currentChild.sibling, newChild = newChild.sibling = createWorkInProgress(
      currentChild,
      currentChild.pendingProps
    ), newChild.return = workInProgress2;
  newChild.sibling = null;
}
function resetChildFibers(workInProgress2, lanes) {
  let child = workInProgress2.child;
  for (; child !== null; )
    resetWorkInProgress(child, lanes), child = child.sibling;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberClassUpdateQueue.js
var UpdateState = 0, ReplaceState = 1, ForceUpdate = 2, CaptureUpdate = 3, hasForceUpdate = !1;
function initializeUpdateQueue(fiber) {
  let queue = {
    baseState: fiber.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: {
      pending: null,
      lanes: NoLanes,
      hiddenCallbacks: null
    },
    callbacks: null
  };
  fiber.updateQueue = queue;
}
function cloneUpdateQueue(current3, workInProgress2) {
  let queue = workInProgress2.updateQueue, currentQueue = current3.updateQueue;
  if (queue === currentQueue) {
    let clone = {
      baseState: currentQueue.baseState,
      firstBaseUpdate: currentQueue.firstBaseUpdate,
      lastBaseUpdate: currentQueue.lastBaseUpdate,
      shared: currentQueue.shared,
      callbacks: null
    };
    workInProgress2.updateQueue = clone;
  }
}
function createUpdate(lane) {
  return {
    lane,
    tag: UpdateState,
    payload: null,
    callback: null,
    next: null
  };
}
function enqueueUpdate2(fiber, update, lane) {
  let updateQueue = fiber.updateQueue;
  if (updateQueue === null)
    return null;
  let sharedQueue = updateQueue.shared;
  if (isUnsafeClassRenderPhaseUpdate(fiber)) {
    let pending = sharedQueue.pending;
    return pending === null ? update.next = update : (update.next = pending.next, pending.next = update), sharedQueue.pending = update, unsafe_markUpdateLaneFromFiberToRoot(fiber, lane);
  } else
    return enqueueConcurrentClassUpdate(fiber, sharedQueue, update, lane);
}
function entangleTransitions(root2, fiber, lane) {
  let updateQueue = fiber.updateQueue;
  if (updateQueue === null)
    return;
  let sharedQueue = updateQueue.shared;
  if (isTransitionLane(lane)) {
    let queueLanes = sharedQueue.lanes;
    queueLanes = intersectLanes(queueLanes, root2.pendingLanes);
    let newQueueLanes = mergeLanes(queueLanes, lane);
    sharedQueue.lanes = newQueueLanes, markRootEntangled(root2, newQueueLanes);
  }
}
function enqueueCapturedUpdate(workInProgress2, capturedUpdate) {
  let queue = workInProgress2.updateQueue, current3 = workInProgress2.alternate;
  if (current3 !== null) {
    let currentQueue = current3.updateQueue;
    if (queue === currentQueue) {
      let newFirst = null, newLast = null, firstBaseUpdate = queue.firstBaseUpdate;
      if (firstBaseUpdate !== null) {
        let update = firstBaseUpdate;
        do {
          let clone = {
            lane: update.lane,
            tag: update.tag,
            payload: update.payload,
            // When this update is rebased, we should not fire its
            // callback again.
            callback: null,
            next: null
          };
          newLast === null ? newFirst = newLast = clone : (newLast.next = clone, newLast = clone), update = update.next;
        } while (update !== null);
        newLast === null ? newFirst = newLast = capturedUpdate : (newLast.next = capturedUpdate, newLast = capturedUpdate);
      } else
        newFirst = newLast = capturedUpdate;
      queue = {
        baseState: currentQueue.baseState,
        firstBaseUpdate: newFirst,
        lastBaseUpdate: newLast,
        shared: currentQueue.shared,
        callbacks: currentQueue.callbacks
      }, workInProgress2.updateQueue = queue;
      return;
    }
  }
  let lastBaseUpdate = queue.lastBaseUpdate;
  lastBaseUpdate === null ? queue.firstBaseUpdate = capturedUpdate : lastBaseUpdate.next = capturedUpdate, queue.lastBaseUpdate = capturedUpdate;
}
function getStateFromUpdate(workInProgress2, queue, update, prevState, nextProps, instance) {
  switch (update.tag) {
    case ReplaceState: {
      let payload = update.payload;
      return typeof payload == "function" ? payload.call(instance, prevState, nextProps) : payload;
    }
    case CaptureUpdate:
      workInProgress2.flags = workInProgress2.flags & ~ShouldCapture | DidCapture;
    // Intentional fallthrough
    case UpdateState: {
      let payload = update.payload, partialState;
      return typeof payload == "function" ? partialState = payload.call(instance, prevState, nextProps) : partialState = payload, partialState == null ? prevState : assign_default({}, prevState, partialState);
    }
    case ForceUpdate:
      return hasForceUpdate = !0, prevState;
  }
  return prevState;
}
var didReadFromEntangledAsyncAction = !1;
function suspendIfUpdateReadFromEntangledAsyncAction() {
  if (didReadFromEntangledAsyncAction) {
    let entangledActionThenable = peekEntangledActionThenable();
    if (entangledActionThenable !== null)
      throw entangledActionThenable;
  }
}
function processUpdateQueue(workInProgress2, props, instance, renderLanes2) {
  didReadFromEntangledAsyncAction = !1;
  let queue = workInProgress2.updateQueue;
  hasForceUpdate = !1;
  let firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
  if (pendingQueue !== null) {
    queue.shared.pending = null;
    let lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
    lastPendingUpdate.next = null, lastBaseUpdate === null ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate, lastBaseUpdate = lastPendingUpdate;
    let current3 = workInProgress2.alternate;
    if (current3 !== null) {
      let currentQueue = current3.updateQueue, currentLastBaseUpdate = currentQueue.lastBaseUpdate;
      currentLastBaseUpdate !== lastBaseUpdate && (currentLastBaseUpdate === null ? currentQueue.firstBaseUpdate = firstPendingUpdate : currentLastBaseUpdate.next = firstPendingUpdate, currentQueue.lastBaseUpdate = lastPendingUpdate);
    }
  }
  if (firstBaseUpdate !== null) {
    let newState = queue.baseState, newLanes = NoLanes, newBaseState = null, newFirstBaseUpdate = null, newLastBaseUpdate = null, update = firstBaseUpdate;
    do {
      let updateLane = removeLanes(update.lane, OffscreenLane), isHiddenUpdate = updateLane !== update.lane;
      if (isHiddenUpdate ? !isSubsetOfLanes(getWorkInProgressRootRenderLanes(), updateLane) : !isSubsetOfLanes(renderLanes2, updateLane)) {
        let clone = {
          lane: updateLane,
          tag: update.tag,
          payload: update.payload,
          callback: update.callback,
          next: null
        };
        newLastBaseUpdate === null ? (newFirstBaseUpdate = newLastBaseUpdate = clone, newBaseState = newState) : newLastBaseUpdate = newLastBaseUpdate.next = clone, newLanes = mergeLanes(newLanes, updateLane);
      } else {
        if (updateLane !== NoLane && updateLane === peekEntangledActionLane() && (didReadFromEntangledAsyncAction = !0), newLastBaseUpdate !== null) {
          let clone = {
            // This update is going to be committed so we never want uncommit
            // it. Using NoLane works because 0 is a subset of all bitmasks, so
            // this will never be skipped by the check above.
            lane: NoLane,
            tag: update.tag,
            payload: update.payload,
            // When this update is rebased, we should not fire its
            // callback again.
            callback: null,
            next: null
          };
          newLastBaseUpdate = newLastBaseUpdate.next = clone;
        }
        newState = getStateFromUpdate(
          workInProgress2,
          queue,
          update,
          newState,
          props,
          instance
        );
        let callback = update.callback;
        if (callback !== null) {
          workInProgress2.flags |= Callback, isHiddenUpdate && (workInProgress2.flags |= Visibility);
          let callbacks2 = queue.callbacks;
          callbacks2 === null ? queue.callbacks = [callback] : callbacks2.push(callback);
        }
      }
      if (update = update.next, update === null) {
        if (pendingQueue = queue.shared.pending, pendingQueue === null)
          break;
        {
          let lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
          lastPendingUpdate.next = null, update = firstPendingUpdate, queue.lastBaseUpdate = lastPendingUpdate, queue.shared.pending = null;
        }
      }
    } while (!0);
    newLastBaseUpdate === null && (newBaseState = newState), queue.baseState = newBaseState, queue.firstBaseUpdate = newFirstBaseUpdate, queue.lastBaseUpdate = newLastBaseUpdate, firstBaseUpdate === null && (queue.shared.lanes = NoLanes), markSkippedUpdateLanes(newLanes), workInProgress2.lanes = newLanes, workInProgress2.memoizedState = newState;
  }
}
function callCallback(callback, context) {
  if (typeof callback != "function")
    throw new Error(
      `Invalid argument passed as callback. Expected a function. Instead received: ${callback}`
    );
  callback.call(context);
}
function resetHasForceUpdateBeforeProcessing() {
  hasForceUpdate = !1;
}
function checkHasForceUpdateAfterProcessing() {
  return hasForceUpdate;
}
function deferHiddenCallbacks(updateQueue) {
  let newHiddenCallbacks = updateQueue.callbacks;
  if (newHiddenCallbacks !== null) {
    let existingHiddenCallbacks = updateQueue.shared.hiddenCallbacks;
    existingHiddenCallbacks === null ? updateQueue.shared.hiddenCallbacks = newHiddenCallbacks : updateQueue.shared.hiddenCallbacks = existingHiddenCallbacks.concat(newHiddenCallbacks);
  }
}
function commitHiddenCallbacks(updateQueue, context) {
  let hiddenCallbacks = updateQueue.shared.hiddenCallbacks;
  if (hiddenCallbacks !== null) {
    updateQueue.shared.hiddenCallbacks = null;
    for (let i = 0; i < hiddenCallbacks.length; i++) {
      let callback = hiddenCallbacks[i];
      callCallback(callback, context);
    }
  }
}
function commitCallbacks(updateQueue, context) {
  let callbacks2 = updateQueue.callbacks;
  if (callbacks2 !== null) {
    updateQueue.callbacks = null;
    for (let i = 0; i < callbacks2.length; i++) {
      let callback = callbacks2[i];
      callCallback(callback, context);
    }
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberHiddenContext.js
var currentTreeHiddenStackCursor = createCursor(null), prevEntangledRenderLanesCursor = createCursor(NoLanes);
function pushHiddenContext(fiber, context) {
  let prevEntangledRenderLanes = getEntangledRenderLanes();
  push(prevEntangledRenderLanesCursor, prevEntangledRenderLanes, fiber), push(currentTreeHiddenStackCursor, context, fiber), setEntangledRenderLanes(
    mergeLanes(prevEntangledRenderLanes, context.baseLanes)
  );
}
function reuseHiddenContextOnStack(fiber) {
  push(prevEntangledRenderLanesCursor, getEntangledRenderLanes(), fiber), push(
    currentTreeHiddenStackCursor,
    currentTreeHiddenStackCursor.current,
    fiber
  );
}
function popHiddenContext(fiber) {
  setEntangledRenderLanes(prevEntangledRenderLanesCursor.current), pop(currentTreeHiddenStackCursor, fiber), pop(prevEntangledRenderLanesCursor, fiber);
}
function isCurrentTreeHidden() {
  return currentTreeHiddenStackCursor.current !== null;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberSuspenseContext.js
var suspenseHandlerStackCursor = createCursor(null), shellBoundary = null;
function getShellBoundary() {
  return shellBoundary;
}
function pushPrimaryTreeSuspenseHandler(handler) {
  let current3 = handler.alternate, props = handler.pendingProps;
  if (push(
    suspenseStackCursor,
    setDefaultShallowSuspenseListContext(suspenseStackCursor.current),
    handler
  ), !1) {
    if (shellBoundary === null)
      push(suspenseHandlerStackCursor, handler, handler);
    else {
      let handlerOnStack = suspenseHandlerStackCursor.current;
      push(suspenseHandlerStackCursor, handlerOnStack, handler);
    }
    return;
  }
  push(suspenseHandlerStackCursor, handler, handler), shellBoundary === null && (current3 === null || isCurrentTreeHidden() || current3.memoizedState !== null) && (shellBoundary = handler);
}
function pushFallbackTreeSuspenseHandler(fiber) {
  reuseSuspenseHandlerOnStack(fiber);
}
function pushDehydratedActivitySuspenseHandler(fiber) {
  push(suspenseStackCursor, suspenseStackCursor.current, fiber), push(suspenseHandlerStackCursor, fiber, fiber), shellBoundary === null && (shellBoundary = fiber);
}
function pushOffscreenSuspenseHandler(fiber) {
  fiber.tag === 22 ? (push(suspenseStackCursor, suspenseStackCursor.current, fiber), push(suspenseHandlerStackCursor, fiber, fiber), shellBoundary === null && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack(fiber);
}
function reuseSuspenseHandlerOnStack(fiber) {
  push(suspenseStackCursor, suspenseStackCursor.current, fiber), push(suspenseHandlerStackCursor, getSuspenseHandler(), fiber);
}
function getSuspenseHandler() {
  return suspenseHandlerStackCursor.current;
}
function popSuspenseHandler(fiber) {
  pop(suspenseHandlerStackCursor, fiber), shellBoundary === fiber && (shellBoundary = null), pop(suspenseStackCursor, fiber);
}
var DefaultSuspenseContext = 0, SubtreeSuspenseContextMask = 1, ForceSuspenseFallback = 2, suspenseStackCursor = createCursor(
  DefaultSuspenseContext
);
function hasSuspenseListContext(parentContext, flag) {
  return (parentContext & flag) !== 0;
}
function setDefaultShallowSuspenseListContext(parentContext) {
  return parentContext & SubtreeSuspenseContextMask;
}
function setShallowSuspenseListContext(parentContext, shallowContext) {
  return parentContext & SubtreeSuspenseContextMask | shallowContext;
}
function pushSuspenseListContext(fiber, newContext) {
  let handlerOnStack = suspenseHandlerStackCursor.current;
  push(suspenseHandlerStackCursor, handlerOnStack, fiber), push(suspenseStackCursor, newContext, fiber);
}
function pushSuspenseListCatch(fiber, newContext) {
  push(suspenseHandlerStackCursor, fiber, fiber), push(suspenseStackCursor, newContext, fiber), shellBoundary === null && (shellBoundary = fiber);
}
function popSuspenseListContext(fiber) {
  pop(suspenseStackCursor, fiber), pop(suspenseHandlerStackCursor, fiber), shellBoundary === fiber && (shellBoundary = null);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberSuspenseComponent.js
function findFirstSuspended(row) {
  let node = row;
  for (; node !== null; ) {
    if (node.tag === 13) {
      let state = node.memoizedState;
      if (state !== null) {
        let dehydrated = state.dehydrated;
        if (dehydrated === null || isSuspenseInstancePending(dehydrated) || isSuspenseInstanceFallback(dehydrated))
          return node;
      }
    } else if (node.tag === 19 && // Independent revealOrder can't be trusted because it doesn't
    // keep track of whether it suspended or not.
    node.memoizedProps.revealOrder !== "independent") {
      if ((node.flags & DidCapture) !== NoFlags)
        return node;
    } else if (node.child !== null) {
      node.child.return = node, node = node.child;
      continue;
    }
    if (node === row)
      return null;
    for (; node.sibling === null; ) {
      if (node.return === null || node.return === row)
        return null;
      node = node.return;
    }
    node.sibling.return = node.return, node = node.sibling;
  }
  return null;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberHooks.js
var renderLanes = NoLanes, currentlyRenderingFiber2 = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = !1, didScheduleRenderPhaseUpdateDuringThisPass = !1, shouldDoubleInvokeUserFnsInHooksDEV = !1, localIdCounter = 0, thenableIndexCounter2 = 0, thenableState2 = null, globalClientIdCounter2 = 0, RE_RENDER_LIMIT = 25;
function throwInvalidHookError() {
  throw new Error(
    `Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:
1. You might have mismatching versions of React and the renderer (such as React DOM)
2. You might be breaking the Rules of Hooks
3. You might have more than one copy of React in the same app
See https://react.dev/link/invalid-hook-call for tips about how to debug and fix this problem.`
  );
}
function areHookInputsEqual(nextDeps, prevDeps) {
  if (prevDeps === null)
    return !1;
  for (let i = 0; i < prevDeps.length && i < nextDeps.length; i++)
    if (!objectIs_default(nextDeps[i], prevDeps[i]))
      return !1;
  return !0;
}
function renderWithHooks(current3, workInProgress2, Component, props, secondArg, nextRenderLanes) {
  renderLanes = nextRenderLanes, currentlyRenderingFiber2 = workInProgress2, workInProgress2.memoizedState = null, workInProgress2.updateQueue = null, workInProgress2.lanes = NoLanes, ReactSharedInternalsClient_default.H = current3 === null || current3.memoizedState === null ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
  let shouldDoubleRenderDEV = !1;
  shouldDoubleInvokeUserFnsInHooksDEV = shouldDoubleRenderDEV;
  let children = Component(props, secondArg);
  if (shouldDoubleInvokeUserFnsInHooksDEV = !1, didScheduleRenderPhaseUpdateDuringThisPass && (children = renderWithHooksAgain(
    workInProgress2,
    Component,
    props,
    secondArg
  )), shouldDoubleRenderDEV) {
    setIsStrictModeForDevtools(!0);
    try {
      children = renderWithHooksAgain(
        workInProgress2,
        Component,
        props,
        secondArg
      );
    } finally {
      setIsStrictModeForDevtools(!1);
    }
  }
  return finishRenderingHooks(current3, workInProgress2, Component), children;
}
function finishRenderingHooks(current3, workInProgress2, Component) {
  ReactSharedInternalsClient_default.H = ContextOnlyDispatcher;
  let didRenderTooFewHooks = currentHook !== null && currentHook.next !== null;
  if (renderLanes = NoLanes, currentlyRenderingFiber2 = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = !1, thenableIndexCounter2 = 0, thenableState2 = null, didRenderTooFewHooks)
    throw new Error(
      "Rendered fewer hooks than expected. This may be caused by an accidental early return statement."
    );
  if (current3 !== null && !checkIfWorkInProgressReceivedUpdate()) {
    let currentDependencies = current3.dependencies;
    currentDependencies !== null && checkIfContextChanged(currentDependencies) && markWorkInProgressReceivedUpdate();
  }
}
function replaySuspendedComponentWithHooks(current3, workInProgress2, Component, props, secondArg) {
  workInProgress2.updateQueue = null;
  let children = renderWithHooksAgain(
    workInProgress2,
    Component,
    props,
    secondArg
  );
  return finishRenderingHooks(current3, workInProgress2, Component), children;
}
function renderWithHooksAgain(workInProgress2, Component, props, secondArg) {
  currentlyRenderingFiber2 = workInProgress2;
  let numberOfReRenders = 0, children;
  do {
    if (didScheduleRenderPhaseUpdateDuringThisPass && (thenableState2 = null), thenableIndexCounter2 = 0, didScheduleRenderPhaseUpdateDuringThisPass = !1, numberOfReRenders >= RE_RENDER_LIMIT)
      throw new Error(
        "Too many re-renders. React limits the number of renders to prevent an infinite loop."
      );
    numberOfReRenders += 1, currentHook = null, workInProgressHook = null, workInProgress2.updateQueue != null && resetFunctionComponentUpdateQueue(workInProgress2.updateQueue), ReactSharedInternalsClient_default.H = HooksDispatcherOnRerender, children = Component(props, secondArg);
  } while (didScheduleRenderPhaseUpdateDuringThisPass);
  return children;
}
function renderTransitionAwareHostComponentWithHooks(current3, workInProgress2, lanes) {
  return renderWithHooks(
    current3,
    workInProgress2,
    TransitionAwareHostComponent,
    null,
    null,
    lanes
  );
}
function TransitionAwareHostComponent() {
  let dispatcher = ReactSharedInternalsClient_default.H, [maybeThenable] = dispatcher.useState(), nextState;
  typeof maybeThenable.then == "function" ? nextState = useThenable(maybeThenable) : nextState = maybeThenable;
  let [nextResetState] = dispatcher.useState();
  return (currentHook !== null ? currentHook.memoizedState : null) !== nextResetState && (currentlyRenderingFiber2.flags |= FormReset), nextState;
}
function checkDidRenderIdHook() {
  let didRenderIdHook = localIdCounter !== 0;
  return localIdCounter = 0, didRenderIdHook;
}
function bailoutHooks(current3, workInProgress2, lanes) {
  workInProgress2.updateQueue = current3.updateQueue, workInProgress2.flags &= ~(Passive | Update), current3.lanes = removeLanes(current3.lanes, lanes);
}
function resetHooksAfterThrow() {
  currentlyRenderingFiber2 = null, ReactSharedInternalsClient_default.H = ContextOnlyDispatcher;
}
function resetHooksOnUnwind(workInProgress2) {
  if (didScheduleRenderPhaseUpdate) {
    let hook = workInProgress2.memoizedState;
    for (; hook !== null; ) {
      let queue = hook.queue;
      queue !== null && (queue.pending = null), hook = hook.next;
    }
    didScheduleRenderPhaseUpdate = !1;
  }
  renderLanes = NoLanes, currentlyRenderingFiber2 = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdateDuringThisPass = !1, localIdCounter = 0, thenableIndexCounter2 = 0, thenableState2 = null;
}
function mountWorkInProgressHook() {
  let hook = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return workInProgressHook === null ? currentlyRenderingFiber2.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook, workInProgressHook;
}
function updateWorkInProgressHook() {
  let nextCurrentHook;
  if (currentHook === null) {
    let current3 = currentlyRenderingFiber2.alternate;
    current3 !== null ? nextCurrentHook = current3.memoizedState : nextCurrentHook = null;
  } else
    nextCurrentHook = currentHook.next;
  let nextWorkInProgressHook;
  if (workInProgressHook === null ? nextWorkInProgressHook = currentlyRenderingFiber2.memoizedState : nextWorkInProgressHook = workInProgressHook.next, nextWorkInProgressHook !== null)
    workInProgressHook = nextWorkInProgressHook, nextWorkInProgressHook = workInProgressHook.next, currentHook = nextCurrentHook;
  else {
    if (nextCurrentHook === null)
      throw currentlyRenderingFiber2.alternate === null ? new Error(
        "Update hook called on initial render. This is likely a bug in React. Please file an issue."
      ) : new Error("Rendered more hooks than during the previous render.");
    currentHook = nextCurrentHook;
    let newHook = {
      memoizedState: currentHook.memoizedState,
      baseState: currentHook.baseState,
      baseQueue: currentHook.baseQueue,
      queue: currentHook.queue,
      next: null
    };
    workInProgressHook === null ? currentlyRenderingFiber2.memoizedState = workInProgressHook = newHook : workInProgressHook = workInProgressHook.next = newHook;
  }
  return workInProgressHook;
}
function createFunctionComponentUpdateQueue() {
  return {
    lastEffect: null,
    events: null,
    stores: null,
    memoCache: null
  };
}
function resetFunctionComponentUpdateQueue(updateQueue) {
  updateQueue.lastEffect = null, updateQueue.events = null, updateQueue.stores = null, updateQueue.memoCache != null && (updateQueue.memoCache.index = 0);
}
function useThenable(thenable) {
  let index2 = thenableIndexCounter2;
  thenableIndexCounter2 += 1, thenableState2 === null && (thenableState2 = createThenableState());
  let result = trackUsedThenable(
    thenableState2,
    thenable,
    index2,
    null
  ), workInProgressFiber = currentlyRenderingFiber2;
  if ((workInProgressHook === null ? (
    // We're at the beginning of the list, so read from the first hook from
    // the fiber.
    workInProgressFiber.memoizedState
  ) : workInProgressHook.next) === null) {
    let currentFiber = workInProgressFiber.alternate;
    ReactSharedInternalsClient_default.H = currentFiber === null || currentFiber.memoizedState === null ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
  }
  return result;
}
function use(usable) {
  if (usable !== null && typeof usable == "object") {
    if (typeof usable.then == "function")
      return useThenable(usable);
    if (usable.$$typeof === REACT_RECOVERABLE_TYPE)
      return;
    if (usable.$$typeof === REACT_CONTEXT_TYPE)
      return readContext(usable);
  }
  throw new Error("An unsupported type was passed to use(): " + String(usable));
}
function useMemoCache(size) {
  let memoCache = null, updateQueue = currentlyRenderingFiber2.updateQueue;
  if (updateQueue !== null && (memoCache = updateQueue.memoCache), memoCache == null) {
    let current3 = currentlyRenderingFiber2.alternate;
    if (current3 !== null) {
      let currentUpdateQueue = current3.updateQueue;
      if (currentUpdateQueue !== null) {
        let currentMemoCache = currentUpdateQueue.memoCache;
        currentMemoCache != null && (memoCache = {
          // When enableNoCloningMemoCache is enabled, instead of treating the
          // cache as copy-on-write, like we do with fibers, we share the same
          // cache instance across all render attempts, even if the component
          // is interrupted before it commits.
          //
          // If an update is interrupted, either because it suspended or
          // because of another update, we can reuse the memoized computations
          // from the previous attempt. We can do this because the React
          // Compiler performs atomic writes to the memo cache, i.e. it will
          // not record the inputs to a memoization without also recording its
          // output.
          //
          // This gives us a form of "resuming" within components and hooks.
          //
          // This only works when updating a component that already mounted.
          // It has no impact during initial render, because the memo cache is
          // stored on the fiber, and since we have not implemented resuming
          // for fibers, it's always a fresh memo cache, anyway.
          //
          // However, this alone is pretty useful — it happens whenever you
          // update the UI with fresh data after a mutation/action, which is
          // extremely common in a Suspense-driven (e.g. RSC or Relay) app.
          data: /* Clone the memo cache before each render (copy-on-write) */ currentMemoCache.data.map((array) => array.slice()),
          index: 0
        });
      }
    }
  }
  memoCache == null && (memoCache = {
    data: [],
    index: 0
  }), updateQueue === null && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber2.updateQueue = updateQueue), updateQueue.memoCache = memoCache;
  let data = memoCache.data[memoCache.index];
  if (data === void 0) {
    data = memoCache.data[memoCache.index] = new Array(size);
    for (let i = 0; i < size; i++)
      data[i] = REACT_MEMO_CACHE_SENTINEL;
  } else data.length;
  return memoCache.index++, data;
}
function basicStateReducer(state, action) {
  return typeof action == "function" ? action(state) : action;
}
function mountReducer(reducer, initialArg, init) {
  let hook = mountWorkInProgressHook(), initialState;
  if (init !== void 0) {
    if (initialState = init(initialArg), shouldDoubleInvokeUserFnsInHooksDEV) {
      setIsStrictModeForDevtools(!0);
      try {
        init(initialArg);
      } finally {
        setIsStrictModeForDevtools(!1);
      }
    }
  } else
    initialState = initialArg;
  hook.memoizedState = hook.baseState = initialState;
  let queue = {
    pending: null,
    lanes: NoLanes,
    dispatch: null,
    lastRenderedReducer: reducer,
    lastRenderedState: initialState
  };
  hook.queue = queue;
  let dispatch = queue.dispatch = dispatchReducerAction.bind(
    null,
    currentlyRenderingFiber2,
    queue
  );
  return [hook.memoizedState, dispatch];
}
function updateReducer(reducer, initialArg, init) {
  let hook = updateWorkInProgressHook();
  return updateReducerImpl(hook, currentHook, reducer);
}
function updateReducerImpl(hook, current3, reducer) {
  let queue = hook.queue;
  if (queue === null)
    throw new Error(
      "Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)"
    );
  queue.lastRenderedReducer = reducer;
  let baseQueue = hook.baseQueue, pendingQueue = queue.pending;
  if (pendingQueue !== null) {
    if (baseQueue !== null) {
      let baseFirst = baseQueue.next, pendingFirst = pendingQueue.next;
      baseQueue.next = pendingFirst, pendingQueue.next = baseFirst;
    }
    current3.baseQueue = baseQueue = pendingQueue, queue.pending = null;
  }
  let baseState = hook.baseState;
  if (baseQueue === null)
    hook.memoizedState = baseState;
  else {
    let first = baseQueue.next, newState = baseState, newBaseState = null, newBaseQueueFirst = null, newBaseQueueLast = null, update = first, didReadFromEntangledAsyncAction2 = !1;
    do {
      let updateLane = removeLanes(update.lane, OffscreenLane), shouldSkipUpdate = updateLane !== update.lane ? !isSubsetOfLanes(getWorkInProgressRootRenderLanes(), updateLane) : !isSubsetOfLanes(renderLanes, updateLane);
      if (!1) {
        let scheduledGesture = update.gesture;
        if (scheduledGesture !== null)
          if (scheduledGesture.count === 0 && !scheduledGesture.committing) {
            update = update.next;
            continue;
          } else if (!isGestureRender(renderLanes))
            shouldSkipUpdate = !0;
          else {
            let root2 = getWorkInProgressRoot();
            if (root2 === null)
              throw new Error(
                "Expected a work-in-progress root. This is a bug in React. Please file an issue."
              );
            shouldSkipUpdate = root2.pendingGestures !== scheduledGesture;
          }
      }
      if (shouldSkipUpdate) {
        let clone = {
          lane: updateLane,
          revertLane: update.revertLane,
          gesture: update.gesture,
          action: update.action,
          hasEagerState: update.hasEagerState,
          eagerState: update.eagerState,
          next: null
        };
        newBaseQueueLast === null ? (newBaseQueueFirst = newBaseQueueLast = clone, newBaseState = newState) : newBaseQueueLast = newBaseQueueLast.next = clone, currentlyRenderingFiber2.lanes = mergeLanes(
          currentlyRenderingFiber2.lanes,
          updateLane
        ), markSkippedUpdateLanes(updateLane);
      } else {
        let revertLane = update.revertLane;
        if (revertLane === NoLane) {
          if (newBaseQueueLast !== null) {
            let clone = {
              // This update is going to be committed so we never want uncommit
              // it. Using NoLane works because 0 is a subset of all bitmasks, so
              // this will never be skipped by the check above.
              lane: NoLane,
              revertLane: NoLane,
              gesture: null,
              action: update.action,
              hasEagerState: update.hasEagerState,
              eagerState: update.eagerState,
              next: null
            };
            newBaseQueueLast = newBaseQueueLast.next = clone;
          }
          updateLane === peekEntangledActionLane() && (didReadFromEntangledAsyncAction2 = !0);
        } else if (isSubsetOfLanes(renderLanes, revertLane)) {
          update = update.next, revertLane === peekEntangledActionLane() && (didReadFromEntangledAsyncAction2 = !0);
          continue;
        } else {
          let clone = {
            // Once we commit an optimistic update, we shouldn't uncommit it
            // until the transition it is associated with has finished
            // (represented by revertLane). Using NoLane here works because 0
            // is a subset of all bitmasks, so this will never be skipped by
            // the check above.
            lane: NoLane,
            // Reuse the same revertLane so we know when the transition
            // has finished.
            revertLane: update.revertLane,
            gesture: null,
            // If it commits, it's no longer a gesture update.
            action: update.action,
            hasEagerState: update.hasEagerState,
            eagerState: update.eagerState,
            next: null
          };
          newBaseQueueLast === null ? (newBaseQueueFirst = newBaseQueueLast = clone, newBaseState = newState) : newBaseQueueLast = newBaseQueueLast.next = clone, currentlyRenderingFiber2.lanes = mergeLanes(
            currentlyRenderingFiber2.lanes,
            revertLane
          ), markSkippedUpdateLanes(revertLane);
        }
        let action = update.action;
        shouldDoubleInvokeUserFnsInHooksDEV && reducer(newState, action), update.hasEagerState ? newState = update.eagerState : newState = reducer(newState, action);
      }
      update = update.next;
    } while (update !== null && update !== first);
    if (newBaseQueueLast === null ? newBaseState = newState : newBaseQueueLast.next = newBaseQueueFirst, !objectIs_default(newState, hook.memoizedState) && (markWorkInProgressReceivedUpdate(), didReadFromEntangledAsyncAction2)) {
      let entangledActionThenable = peekEntangledActionThenable();
      if (entangledActionThenable !== null)
        throw entangledActionThenable;
    }
    hook.memoizedState = newState, hook.baseState = newBaseState, hook.baseQueue = newBaseQueueLast, queue.lastRenderedState = newState;
  }
  baseQueue === null && (queue.lanes = NoLanes);
  let dispatch = queue.dispatch;
  return [hook.memoizedState, dispatch];
}
function rerenderReducer(reducer, initialArg, init) {
  let hook = updateWorkInProgressHook(), queue = hook.queue;
  if (queue === null)
    throw new Error(
      "Should have a queue. You are likely calling Hooks conditionally, which is not allowed. (https://react.dev/link/invalid-hook-call)"
    );
  queue.lastRenderedReducer = reducer;
  let dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
  if (lastRenderPhaseUpdate !== null) {
    queue.pending = null;
    let firstRenderPhaseUpdate = lastRenderPhaseUpdate.next, update = firstRenderPhaseUpdate;
    do {
      let action = update.action;
      newState = reducer(newState, action), update = update.next;
    } while (update !== firstRenderPhaseUpdate);
    objectIs_default(newState, hook.memoizedState) || markWorkInProgressReceivedUpdate(), hook.memoizedState = newState, hook.baseQueue === null && (hook.baseState = newState), queue.lastRenderedState = newState;
  }
  return [newState, dispatch];
}
function mountSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
  let fiber = currentlyRenderingFiber2, hook = mountWorkInProgressHook(), nextSnapshot;
  if (getIsHydrating2()) {
    if (getServerSnapshot === void 0)
      throw new Error(
        "Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering."
      );
    nextSnapshot = getServerSnapshot();
  } else {
    if (nextSnapshot = getSnapshot(), getWorkInProgressRoot() === null)
      throw new Error(
        "Expected a work-in-progress root. This is a bug in React. Please file an issue."
      );
    let rootRenderLanes = getWorkInProgressRootRenderLanes();
    includesBlockingLane(rootRenderLanes) || pushStoreConsistencyCheck(fiber, getSnapshot, nextSnapshot);
  }
  hook.memoizedState = nextSnapshot;
  let inst = {
    value: nextSnapshot,
    getSnapshot
  };
  return hook.queue = inst, mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [subscribe]), fiber.flags |= Passive, pushSimpleEffect(
    9,
    createEffectInstance(),
    updateStoreInstance.bind(null, fiber, inst, nextSnapshot, getSnapshot),
    null
  ), nextSnapshot;
}
function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
  let fiber = currentlyRenderingFiber2, hook = updateWorkInProgressHook(), nextSnapshot, isHydrating2 = getIsHydrating2();
  if (isHydrating2) {
    if (getServerSnapshot === void 0)
      throw new Error(
        "Missing getServerSnapshot, which is required for server-rendered content. Will revert to client rendering."
      );
    nextSnapshot = getServerSnapshot();
  } else
    nextSnapshot = getSnapshot();
  let prevSnapshot = (currentHook || hook).memoizedState, snapshotChanged = !objectIs_default(prevSnapshot, nextSnapshot);
  snapshotChanged && (hook.memoizedState = nextSnapshot, markWorkInProgressReceivedUpdate());
  let inst = hook.queue;
  updateEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [
    subscribe
  ]);
  let storeChanged = inst.getSnapshot !== getSnapshot || snapshotChanged || // Check if the subscribe function changed. We can save some memory by
  // checking whether we scheduled a subscription effect above.
  workInProgressHook !== null && (workInProgressHook.memoizedState.tag & 1) !== 0;
  if (pushSimpleEffect(
    storeChanged ? 9 : 8,
    createEffectInstance(),
    updateStoreInstance.bind(null, fiber, inst, nextSnapshot, getSnapshot),
    null
  ), storeChanged) {
    if (fiber.flags |= Passive, getWorkInProgressRoot() === null)
      throw new Error(
        "Expected a work-in-progress root. This is a bug in React. Please file an issue."
      );
    !isHydrating2 && !includesBlockingLane(renderLanes) && pushStoreConsistencyCheck(fiber, getSnapshot, nextSnapshot);
  }
  return nextSnapshot;
}
function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
  fiber.flags |= StoreConsistency;
  let check = {
    getSnapshot,
    value: renderedSnapshot
  }, componentUpdateQueue = currentlyRenderingFiber2.updateQueue;
  if (componentUpdateQueue === null)
    componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber2.updateQueue = componentUpdateQueue, componentUpdateQueue.stores = [check];
  else {
    let stores = componentUpdateQueue.stores;
    stores === null ? componentUpdateQueue.stores = [check] : stores.push(check);
  }
}
function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
  inst.value = nextSnapshot, inst.getSnapshot = getSnapshot, checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
}
function subscribeToStore(fiber, inst, subscribe) {
  return subscribe(() => {
    checkIfSnapshotChanged(inst) && (startUpdateTimerByLane(SyncLane, "updateSyncExternalStore()", fiber), forceStoreRerender(fiber));
  });
}
function checkIfSnapshotChanged(inst) {
  let latestGetSnapshot = inst.getSnapshot, prevValue = inst.value;
  try {
    let nextValue = latestGetSnapshot();
    return !objectIs_default(prevValue, nextValue);
  } catch {
    return !0;
  }
}
function forceStoreRerender(fiber) {
  let root2 = enqueueConcurrentRenderForLane(fiber, SyncLane);
  root2 !== null && scheduleUpdateOnFiber2(root2, fiber, SyncLane);
}
function mountStateImpl(initialState) {
  let hook = mountWorkInProgressHook();
  if (typeof initialState == "function") {
    let initialStateInitializer = initialState;
    if (initialState = initialStateInitializer(), shouldDoubleInvokeUserFnsInHooksDEV) {
      setIsStrictModeForDevtools(!0);
      try {
        initialStateInitializer();
      } finally {
        setIsStrictModeForDevtools(!1);
      }
    }
  }
  hook.memoizedState = hook.baseState = initialState;
  let queue = {
    pending: null,
    lanes: NoLanes,
    dispatch: null,
    lastRenderedReducer: basicStateReducer,
    lastRenderedState: initialState
  };
  return hook.queue = queue, hook;
}
function mountState(initialState) {
  let hook = mountStateImpl(initialState), queue = hook.queue, dispatch = dispatchSetState.bind(
    null,
    currentlyRenderingFiber2,
    queue
  );
  return queue.dispatch = dispatch, [hook.memoizedState, dispatch];
}
function updateState(initialState) {
  return updateReducer(basicStateReducer, initialState);
}
function rerenderState(initialState) {
  return rerenderReducer(basicStateReducer, initialState);
}
function mountOptimistic(passthrough, reducer) {
  let hook = mountWorkInProgressHook();
  hook.memoizedState = hook.baseState = passthrough;
  let queue = {
    pending: null,
    lanes: NoLanes,
    dispatch: null,
    // Optimistic state does not use the eager update optimization.
    lastRenderedReducer: null,
    lastRenderedState: null
  };
  hook.queue = queue;
  let dispatch = dispatchOptimisticSetState.bind(
    null,
    currentlyRenderingFiber2,
    !0,
    queue
  );
  return queue.dispatch = dispatch, [passthrough, dispatch];
}
function updateOptimistic(passthrough, reducer) {
  let hook = updateWorkInProgressHook();
  return updateOptimisticImpl(
    hook,
    currentHook,
    passthrough,
    reducer
  );
}
function updateOptimisticImpl(hook, current3, passthrough, reducer) {
  return hook.baseState = passthrough, updateReducerImpl(hook, currentHook, typeof reducer == "function" ? reducer : basicStateReducer);
}
function rerenderOptimistic(passthrough, reducer) {
  let hook = updateWorkInProgressHook();
  if (currentHook !== null)
    return updateOptimisticImpl(
      hook,
      currentHook,
      passthrough,
      reducer
    );
  hook.baseState = passthrough;
  let dispatch = hook.queue.dispatch;
  return [passthrough, dispatch];
}
function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
  if (isRenderPhaseUpdate(fiber))
    throw new Error("Cannot update action state while rendering.");
  let currentAction = actionQueue.action;
  if (currentAction === null)
    return;
  let actionNode = {
    payload,
    action: currentAction,
    next: null,
    // circular
    isTransition: !0,
    status: "pending",
    value: null,
    reason: null,
    listeners: [],
    then(listener) {
      actionNode.listeners.push(listener);
    }
  };
  ReactSharedInternalsClient_default.T !== null ? (setPendingState(!0), setState(actionNode)) : (actionNode.isTransition = !1, setState(actionNode));
  let last = actionQueue.pending;
  if (last === null)
    actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode);
  else {
    let first = last.next;
    actionNode.next = first, actionQueue.pending = last.next = actionNode;
  }
}
function runActionStateAction(actionQueue, node) {
  let action = node.action, payload = node.payload, prevState = actionQueue.state;
  if (node.isTransition) {
    let prevTransition = ReactSharedInternalsClient_default.T, currentTransition = {};
    currentTransition.types = prevTransition !== null ? (
      // If we're a nested transition, we should use the same set as the parent
      // since we're conceptually always joined into the same entangled transition.
      // In practice, this only matters if we add transition types in the inner
      // without setting state. In that case, the inner transition can finish
      // without waiting for the outer.
      prevTransition.types
    ) : null, !1, !1, ReactSharedInternalsClient_default.T = currentTransition;
    try {
      let returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternalsClient_default.S;
      onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue), handleActionReturnValue(actionQueue, node, returnValue);
    } catch (error) {
      onActionError(actionQueue, node, error);
    } finally {
      prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternalsClient_default.T = prevTransition;
    }
  } else
    try {
      let returnValue = action(prevState, payload);
      handleActionReturnValue(actionQueue, node, returnValue);
    } catch (error) {
      onActionError(actionQueue, node, error);
    }
}
function handleActionReturnValue(actionQueue, node, returnValue) {
  returnValue !== null && typeof returnValue == "object" && // $FlowFixMe[method-unbinding]
  typeof returnValue.then == "function" ? returnValue.then(
    (nextState) => {
      onActionSuccess(actionQueue, node, nextState);
    },
    (error) => onActionError(actionQueue, node, error)
  ) : onActionSuccess(actionQueue, node, returnValue);
}
function onActionSuccess(actionQueue, actionNode, nextState) {
  actionNode.status = "fulfilled", actionNode.value = nextState, notifyActionListeners(actionNode), actionQueue.state = nextState;
  let last = actionQueue.pending;
  if (last !== null) {
    let first = last.next;
    if (first === last)
      actionQueue.pending = null;
    else {
      let next = first.next;
      last.next = next, runActionStateAction(actionQueue, next);
    }
  }
}
function onActionError(actionQueue, actionNode, error) {
  let last = actionQueue.pending;
  if (actionQueue.pending = null, last !== null) {
    let first = last.next;
    do
      actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
    while (actionNode !== first);
  }
  actionQueue.action = null;
}
function notifyActionListeners(actionNode) {
  let listeners = actionNode.listeners;
  for (let i = 0; i < listeners.length; i++) {
    let listener = listeners[i];
    listener();
  }
}
function actionStateReducer(oldState, newState) {
  return newState;
}
function mountActionState(action, initialStateProp, permalink) {
  let initialState = initialStateProp;
  if (getIsHydrating2()) {
    let ssrFormState = getWorkInProgressRoot().formState;
    ssrFormState !== null && tryToClaimNextHydratableFormMarkerInstance(
      currentlyRenderingFiber2
    ) && (initialState = ssrFormState[0]);
  }
  let stateHook = mountWorkInProgressHook();
  stateHook.memoizedState = stateHook.baseState = initialState;
  let stateQueue = {
    pending: null,
    lanes: NoLanes,
    dispatch: null,
    lastRenderedReducer: actionStateReducer,
    lastRenderedState: initialState
  };
  stateHook.queue = stateQueue;
  let setState = dispatchSetState.bind(
    null,
    currentlyRenderingFiber2,
    stateQueue
  );
  stateQueue.dispatch = setState;
  let pendingStateHook = mountStateImpl(!1), setPendingState = dispatchOptimisticSetState.bind(
    null,
    currentlyRenderingFiber2,
    !1,
    pendingStateHook.queue
  ), actionQueueHook = mountWorkInProgressHook(), actionQueue = {
    state: initialState,
    dispatch: null,
    // circular
    action,
    pending: null
  };
  actionQueueHook.queue = actionQueue;
  let dispatch = dispatchActionState.bind(
    null,
    currentlyRenderingFiber2,
    actionQueue,
    setPendingState,
    setState
  );
  return actionQueue.dispatch = dispatch, actionQueueHook.memoizedState = action, [initialState, dispatch, !1];
}
function updateActionState(action, initialState, permalink) {
  let stateHook = updateWorkInProgressHook();
  return updateActionStateImpl(
    stateHook,
    currentHook,
    action,
    initialState,
    permalink
  );
}
function updateActionStateImpl(stateHook, currentStateHook, action, initialState, permalink) {
  let [actionResult] = updateReducerImpl(
    stateHook,
    currentStateHook,
    actionStateReducer
  ), [isPending] = updateState(!1), state;
  if (typeof actionResult == "object" && // $FlowFixMe[invalid-compare]
  actionResult !== null && // $FlowFixMe[method-unbinding]
  typeof actionResult.then == "function")
    try {
      state = useThenable(actionResult);
    } catch (x) {
      throw x === SuspenseException ? SuspenseActionException : x;
    }
  else
    state = actionResult;
  let actionQueueHook = updateWorkInProgressHook(), actionQueue = actionQueueHook.queue, dispatch = actionQueue.dispatch, prevAction = actionQueueHook.memoizedState;
  return action !== prevAction && (currentlyRenderingFiber2.flags |= Passive, pushSimpleEffect(
    9,
    createEffectInstance(),
    actionStateActionEffect.bind(null, actionQueue, action),
    null
  )), [state, dispatch, isPending];
}
function actionStateActionEffect(actionQueue, action) {
  actionQueue.action = action;
}
function rerenderActionState(action, initialState, permalink) {
  let stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
  if (currentStateHook !== null)
    return updateActionStateImpl(
      stateHook,
      currentStateHook,
      action,
      initialState,
      permalink
    );
  updateWorkInProgressHook();
  let state = stateHook.memoizedState, actionQueueHook = updateWorkInProgressHook(), dispatch = actionQueueHook.queue.dispatch;
  return actionQueueHook.memoizedState = action, [state, dispatch, !1];
}
function pushSimpleEffect(tag, inst, create, deps) {
  return pushEffectImpl({
    tag,
    create,
    deps,
    inst,
    // Circular
    next: null
  });
}
function pushEffectImpl(effect) {
  let componentUpdateQueue = currentlyRenderingFiber2.updateQueue;
  componentUpdateQueue === null && (componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber2.updateQueue = componentUpdateQueue);
  let lastEffect = componentUpdateQueue.lastEffect;
  if (lastEffect === null)
    componentUpdateQueue.lastEffect = effect.next = effect;
  else {
    let firstEffect = lastEffect.next;
    lastEffect.next = effect, effect.next = firstEffect, componentUpdateQueue.lastEffect = effect;
  }
  return effect;
}
function createEffectInstance() {
  return { destroy: void 0 };
}
function mountRef(initialValue) {
  let hook = mountWorkInProgressHook(), ref = { current: initialValue };
  return hook.memoizedState = ref, ref;
}
function updateRef(initialValue) {
  return updateWorkInProgressHook().memoizedState;
}
function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
  let hook = mountWorkInProgressHook(), nextDeps = deps === void 0 ? null : deps;
  currentlyRenderingFiber2.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(
    1 | hookFlags,
    createEffectInstance(),
    create,
    nextDeps
  );
}
function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
  let hook = updateWorkInProgressHook(), nextDeps = deps === void 0 ? null : deps, inst = hook.memoizedState.inst;
  if (currentHook !== null && nextDeps !== null) {
    let prevDeps = currentHook.memoizedState.deps;
    if (areHookInputsEqual(nextDeps, prevDeps)) {
      hook.memoizedState = pushSimpleEffect(
        hookFlags,
        inst,
        create,
        nextDeps
      );
      return;
    }
  }
  currentlyRenderingFiber2.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(
    1 | hookFlags,
    inst,
    create,
    nextDeps
  );
}
function mountEffect(create, deps) {
  mountEffectImpl(
    Passive | PassiveStatic,
    8,
    create,
    deps
  );
}
function updateEffect(create, deps) {
  updateEffectImpl(Passive, 8, create, deps);
}
function useEffectEventImpl(payload) {
  currentlyRenderingFiber2.flags |= Update;
  let componentUpdateQueue = currentlyRenderingFiber2.updateQueue;
  if (componentUpdateQueue === null)
    componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber2.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
  else {
    let events = componentUpdateQueue.events;
    events === null ? componentUpdateQueue.events = [payload] : events.push(payload);
  }
}
function mountEvent(callback) {
  let hook = mountWorkInProgressHook(), ref = { impl: callback };
  return hook.memoizedState = ref, function() {
    if (isInvalidExecutionContextForEventFunction())
      throw new Error(
        "A function wrapped in useEffectEvent can't be called during rendering."
      );
    return ref.impl.apply(void 0, arguments);
  };
}
function updateEvent(callback) {
  let ref = updateWorkInProgressHook().memoizedState;
  return useEffectEventImpl({ ref, nextImpl: callback }), function() {
    if (isInvalidExecutionContextForEventFunction())
      throw new Error(
        "A function wrapped in useEffectEvent can't be called during rendering."
      );
    return ref.impl.apply(void 0, arguments);
  };
}
function mountInsertionEffect(create, deps) {
  mountEffectImpl(Update, 2, create, deps);
}
function updateInsertionEffect(create, deps) {
  return updateEffectImpl(Update, 2, create, deps);
}
function mountLayoutEffect(create, deps) {
  let fiberFlags = Update | LayoutStatic;
  return mountEffectImpl(fiberFlags, 4, create, deps);
}
function updateLayoutEffect(create, deps) {
  return updateEffectImpl(Update, 4, create, deps);
}
function imperativeHandleEffect(create, ref) {
  if (typeof ref == "function") {
    let refCallback = ref, inst = create(), refCleanup = refCallback(inst);
    return () => {
      typeof refCleanup == "function" ? refCleanup() : refCallback(null);
    };
  } else if (ref != null) {
    let refObject = ref, inst = create();
    return refObject.current = inst, () => {
      refObject.current = null;
    };
  }
}
function mountImperativeHandle(ref, create, deps) {
  let effectDeps = deps != null ? deps.concat([ref]) : null, fiberFlags = Update | LayoutStatic;
  mountEffectImpl(
    fiberFlags,
    4,
    imperativeHandleEffect.bind(null, create, ref),
    effectDeps
  );
}
function updateImperativeHandle(ref, create, deps) {
  let effectDeps = deps != null ? deps.concat([ref]) : null;
  updateEffectImpl(
    Update,
    4,
    imperativeHandleEffect.bind(null, create, ref),
    effectDeps
  );
}
function mountDebugValue(value, formatterFn) {
}
var updateDebugValue = mountDebugValue;
function mountCallback(callback, deps) {
  let hook = mountWorkInProgressHook(), nextDeps = deps === void 0 ? null : deps;
  return hook.memoizedState = [callback, nextDeps], callback;
}
function updateCallback(callback, deps) {
  let hook = updateWorkInProgressHook(), nextDeps = deps === void 0 ? null : deps, prevState = hook.memoizedState;
  if (nextDeps !== null) {
    let prevDeps = prevState[1];
    if (areHookInputsEqual(nextDeps, prevDeps))
      return prevState[0];
  }
  return hook.memoizedState = [callback, nextDeps], callback;
}
function mountMemo(nextCreate, deps) {
  let hook = mountWorkInProgressHook(), nextDeps = deps === void 0 ? null : deps, nextValue = nextCreate();
  if (shouldDoubleInvokeUserFnsInHooksDEV) {
    setIsStrictModeForDevtools(!0);
    try {
      nextCreate();
    } finally {
      setIsStrictModeForDevtools(!1);
    }
  }
  return hook.memoizedState = [nextValue, nextDeps], nextValue;
}
function updateMemo(nextCreate, deps) {
  let hook = updateWorkInProgressHook(), nextDeps = deps === void 0 ? null : deps, prevState = hook.memoizedState;
  if (nextDeps !== null) {
    let prevDeps = prevState[1];
    if (areHookInputsEqual(nextDeps, prevDeps))
      return prevState[0];
  }
  let nextValue = nextCreate();
  if (shouldDoubleInvokeUserFnsInHooksDEV) {
    setIsStrictModeForDevtools(!0);
    try {
      nextCreate();
    } finally {
      setIsStrictModeForDevtools(!1);
    }
  }
  return hook.memoizedState = [nextValue, nextDeps], nextValue;
}
function mountDeferredValue(value, initialValue) {
  let hook = mountWorkInProgressHook();
  return mountDeferredValueImpl(hook, value, initialValue);
}
function updateDeferredValue(value, initialValue) {
  let hook = updateWorkInProgressHook(), prevValue = currentHook.memoizedState;
  return updateDeferredValueImpl(hook, prevValue, value, initialValue);
}
function rerenderDeferredValue(value, initialValue) {
  let hook = updateWorkInProgressHook();
  if (currentHook === null)
    return mountDeferredValueImpl(hook, value, initialValue);
  {
    let prevValue = currentHook.memoizedState;
    return updateDeferredValueImpl(hook, prevValue, value, initialValue);
  }
}
function isRenderingDeferredWork() {
  if (!includesSomeLane(renderLanes, DeferredLane))
    return !1;
  let rootRenderLanes = getWorkInProgressRootRenderLanes();
  return !includesSomeLane(rootRenderLanes, UpdateLanes);
}
function mountDeferredValueImpl(hook, value, initialValue) {
  if (
    // When `initialValue` is provided, we defer the initial render even if the
    // current render is not synchronous.
    initialValue !== void 0 && // However, to avoid waterfalls, we do not defer if this render
    // was itself spawned by an earlier useDeferredValue. Check if DeferredLane
    // is part of the render lanes.
    !isRenderingDeferredWork()
  ) {
    hook.memoizedState = initialValue;
    let deferredLane = requestDeferredLane();
    return currentlyRenderingFiber2.lanes = mergeLanes(
      currentlyRenderingFiber2.lanes,
      deferredLane
    ), markSkippedUpdateLanes(deferredLane), initialValue;
  } else
    return hook.memoizedState = value, value;
}
function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
  if (objectIs_default(value, prevValue))
    return value;
  if (isCurrentTreeHidden()) {
    let resultValue = mountDeferredValueImpl(hook, value, initialValue);
    return objectIs_default(resultValue, prevValue) || markWorkInProgressReceivedUpdate(), resultValue;
  }
  if (!includesOnlyNonUrgentLanes(renderLanes) && !isRenderingDeferredWork()) {
    let deferredLane = requestDeferredLane();
    return currentlyRenderingFiber2.lanes = mergeLanes(
      currentlyRenderingFiber2.lanes,
      deferredLane
    ), markSkippedUpdateLanes(deferredLane), prevValue;
  } else
    return markWorkInProgressReceivedUpdate(), hook.memoizedState = value, value;
}
function startTransition(fiber, queue, pendingState, finishedState, callback, options) {
  let previousPriority = getCurrentUpdatePriority();
  setCurrentUpdatePriority(
    higherEventPriority(previousPriority, ContinuousEventPriority)
  );
  let prevTransition = ReactSharedInternalsClient_default.T, currentTransition = {};
  currentTransition.types = prevTransition !== null ? (
    // If we're a nested transition, we should use the same set as the parent
    // since we're conceptually always joined into the same entangled transition.
    // In practice, this only matters if we add transition types in the inner
    // without setting state. In that case, the inner transition can finish
    // without waiting for the outer.
    prevTransition.types
  ) : null, !1, !1, ReactSharedInternalsClient_default.T = currentTransition, dispatchOptimisticSetState(fiber, !1, queue, pendingState);
  try {
    let returnValue = callback(), onStartTransitionFinish = ReactSharedInternalsClient_default.S;
    if (onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue), returnValue !== null && typeof returnValue == "object" && typeof returnValue.then == "function") {
      let thenableForFinishedState = chainThenableValue(
        returnValue,
        finishedState
      );
      dispatchSetStateInternal(
        fiber,
        queue,
        thenableForFinishedState,
        requestUpdateLane(fiber)
      );
    } else
      dispatchSetStateInternal(
        fiber,
        queue,
        finishedState,
        requestUpdateLane(fiber)
      );
  } catch (error) {
    dispatchSetStateInternal(
      fiber,
      queue,
      {
        then() {
        },
        status: "rejected",
        reason: error
      },
      requestUpdateLane(fiber)
    );
  } finally {
    setCurrentUpdatePriority(previousPriority), prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternalsClient_default.T = prevTransition;
  }
}
var noop2 = () => {
};
function startHostTransition(formFiber, pendingState, action, formData) {
  if (formFiber.tag !== 5)
    throw new Error(
      "Expected the form instance to be a HostComponent. This is a bug in React."
    );
  let queue = ensureFormComponentIsStateful(formFiber).queue;
  startHostActionTimer(formFiber), startTransition(
    formFiber,
    queue,
    pendingState,
    NotPendingTransition,
    // TODO: `startTransition` both sets the pending state and dispatches
    // the action, if one is provided. Consider refactoring these two
    // concerns to avoid the extra lambda.
    action === null ? (
      // No action was provided, but we still call `startTransition` to
      // set the pending form status.
      noop2
    ) : () => (requestFormReset(formFiber), action(formData))
  );
}
function ensureFormComponentIsStateful(formFiber) {
  let existingStateHook = formFiber.memoizedState;
  if (existingStateHook !== null)
    return existingStateHook;
  let stateHook = {
    memoizedState: NotPendingTransition,
    baseState: NotPendingTransition,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: NoLanes,
      // We're going to cheat and intentionally not create a bound dispatch
      // method, because we can call it directly in startTransition.
      dispatch: null,
      lastRenderedReducer: basicStateReducer,
      lastRenderedState: NotPendingTransition
    },
    next: null
  }, initialResetState = {}, resetStateHook = {
    memoizedState: initialResetState,
    baseState: initialResetState,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: NoLanes,
      // We're going to cheat and intentionally not create a bound dispatch
      // method, because we can call it directly in startTransition.
      dispatch: null,
      lastRenderedReducer: basicStateReducer,
      lastRenderedState: initialResetState
    },
    next: null
  };
  stateHook.next = resetStateHook, formFiber.memoizedState = stateHook;
  let alternate = formFiber.alternate;
  return alternate !== null && (alternate.memoizedState = stateHook), stateHook;
}
function requestFormReset(formFiber) {
  let transition = requestCurrentTransition();
  if (transition !== null) {
    if (!1)
      throw new Error(
        "Cannot requestFormReset() inside a startGestureTransition. There should be no side-effects associated with starting a Gesture until its Action is invoked. Move side-effects to the Action instead."
      );
  }
  let stateHook = ensureFormComponentIsStateful(formFiber), newResetState = {};
  stateHook.next === null && (stateHook = formFiber.alternate.memoizedState);
  let resetStateQueue = stateHook.next.queue;
  dispatchSetStateInternal(
    formFiber,
    resetStateQueue,
    newResetState,
    requestUpdateLane(formFiber)
  );
}
function mountTransition() {
  let stateHook = mountStateImpl(!1), start = startTransition.bind(
    null,
    currentlyRenderingFiber2,
    stateHook.queue,
    !0,
    !1
  ), hook = mountWorkInProgressHook();
  return hook.memoizedState = start, [!1, start];
}
function updateTransition() {
  let [booleanOrThenable] = updateState(!1), start = updateWorkInProgressHook().memoizedState;
  return [typeof booleanOrThenable == "boolean" ? booleanOrThenable : (
    // This will suspend until the async action scope has finished.
    useThenable(booleanOrThenable)
  ), start];
}
function rerenderTransition() {
  let [booleanOrThenable] = rerenderState(!1), start = updateWorkInProgressHook().memoizedState;
  return [typeof booleanOrThenable == "boolean" ? booleanOrThenable : (
    // This will suspend until the async action scope has finished.
    useThenable(booleanOrThenable)
  ), start];
}
function useHostTransitionStatus() {
  return readContext(HostTransitionContext);
}
function mountId() {
  let hook = mountWorkInProgressHook(), identifierPrefix = getWorkInProgressRoot().identifierPrefix, id;
  if (getIsHydrating2()) {
    let treeId = getTreeId();
    id = "_" + identifierPrefix + "R_" + treeId;
    let localId = localIdCounter++;
    localId > 0 && (id += "H" + localId.toString(32)), id += "_";
  } else {
    let globalClientId = globalClientIdCounter2++;
    id = "_" + identifierPrefix + "r_" + globalClientId.toString(32) + "_";
  }
  return hook.memoizedState = id, id;
}
function updateId() {
  return updateWorkInProgressHook().memoizedState;
}
function mountRefresh() {
  let hook = mountWorkInProgressHook();
  return hook.memoizedState = refreshCache.bind(
    null,
    currentlyRenderingFiber2
  );
}
function updateRefresh() {
  return updateWorkInProgressHook().memoizedState;
}
function refreshCache(fiber, seedKey, seedValue) {
  let provider = fiber.return;
  for (; provider !== null; ) {
    switch (provider.tag) {
      case 24:
      case 3: {
        let lane = requestUpdateLane(provider), refreshUpdate = createUpdate(lane), root2 = enqueueUpdate2(provider, refreshUpdate, lane);
        root2 !== null && (startUpdateTimerByLane(lane, "refresh()", fiber), scheduleUpdateOnFiber2(root2, provider, lane), entangleTransitions(root2, provider, lane));
        let seededCache = createCache();
        seedKey != null && root2 !== null && !1 && seededCache.data.set(seedKey, seedValue);
        let payload = {
          cache: seededCache
        };
        refreshUpdate.payload = payload;
        return;
      }
    }
    provider = provider.return;
  }
}
function dispatchReducerAction(fiber, queue, action) {
  let lane = requestUpdateLane(fiber), update = {
    lane,
    revertLane: NoLane,
    gesture: null,
    action,
    hasEagerState: !1,
    eagerState: null,
    next: null
  };
  if (isRenderPhaseUpdate(fiber))
    enqueueRenderPhaseUpdate(queue, update);
  else {
    let root2 = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
    root2 !== null && (startUpdateTimerByLane(lane, "dispatch()", fiber), scheduleUpdateOnFiber2(root2, fiber, lane), entangleTransitionUpdate(root2, queue, lane));
  }
  markUpdateInDevTools(fiber, lane, action);
}
function dispatchSetState(fiber, queue, action) {
  let lane = requestUpdateLane(fiber);
  dispatchSetStateInternal(
    fiber,
    queue,
    action,
    lane
  ) && startUpdateTimerByLane(lane, "setState()", fiber), markUpdateInDevTools(fiber, lane, action);
}
function dispatchSetStateInternal(fiber, queue, action, lane) {
  let update = {
    lane,
    revertLane: NoLane,
    gesture: null,
    action,
    hasEagerState: !1,
    eagerState: null,
    next: null
  };
  if (isRenderPhaseUpdate(fiber))
    enqueueRenderPhaseUpdate(queue, update);
  else {
    let alternate = fiber.alternate;
    if (fiber.lanes === NoLanes && (alternate === null || alternate.lanes === NoLanes)) {
      let lastRenderedReducer = queue.lastRenderedReducer;
      if (lastRenderedReducer !== null) {
        let prevDispatcher = null;
        try {
          let currentState = queue.lastRenderedState, eagerState = lastRenderedReducer(currentState, action);
          if (update.hasEagerState = !0, update.eagerState = eagerState, objectIs_default(eagerState, currentState))
            return enqueueConcurrentHookUpdateAndEagerlyBailout(fiber, queue, update), !1;
        } catch {
        }
      }
    }
    let root2 = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
    if (root2 !== null)
      return scheduleUpdateOnFiber2(root2, fiber, lane), entangleTransitionUpdate(root2, queue, lane), !0;
  }
  return !1;
}
function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
  let transition = requestCurrentTransition(), lane = SyncLane, update = {
    lane,
    // After committing, the optimistic update is "reverted" using the same
    // lane as the transition it's associated with.
    revertLane: requestTransitionLane(transition),
    gesture: null,
    action,
    hasEagerState: !1,
    eagerState: null,
    next: null
  };
  if (isRenderPhaseUpdate(fiber)) {
    if (throwIfDuringRender)
      throw new Error("Cannot update optimistic state while rendering.");
  } else {
    let root2 = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
    if (root2 !== null && (startUpdateTimerByLane(lane, "setOptimistic()", fiber), scheduleUpdateOnFiber2(root2, fiber, lane), !1)) {
      let provider = transition.gesture;
      if (provider !== null) {
        let gesture = update.gesture = scheduleGesture(root2, provider);
        gesture.revertLane === NoLane ? gesture.revertLane = update.revertLane : update.revertLane = gesture.revertLane;
      }
    }
  }
  markUpdateInDevTools(fiber, lane, action);
}
function isRenderPhaseUpdate(fiber) {
  let alternate = fiber.alternate;
  return fiber === currentlyRenderingFiber2 || alternate !== null && alternate === currentlyRenderingFiber2;
}
function enqueueRenderPhaseUpdate(queue, update) {
  didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = !0;
  let pending = queue.pending;
  pending === null ? update.next = update : (update.next = pending.next, pending.next = update), queue.pending = update;
}
function entangleTransitionUpdate(root2, queue, lane) {
  if (isTransitionLane(lane)) {
    let queueLanes = queue.lanes;
    queueLanes = intersectLanes(queueLanes, root2.pendingLanes);
    let newQueueLanes = mergeLanes(queueLanes, lane);
    queue.lanes = newQueueLanes, markRootEntangled(root2, newQueueLanes);
  }
}
function markUpdateInDevTools(fiber, lane, action) {
  !1;
}
var ContextOnlyDispatcher = {
  readContext,
  use,
  useCallback: throwInvalidHookError,
  useContext: throwInvalidHookError,
  useEffect: throwInvalidHookError,
  useImperativeHandle: throwInvalidHookError,
  useLayoutEffect: throwInvalidHookError,
  useInsertionEffect: throwInvalidHookError,
  useMemo: throwInvalidHookError,
  useReducer: throwInvalidHookError,
  useRef: throwInvalidHookError,
  useState: throwInvalidHookError,
  useDebugValue: throwInvalidHookError,
  useDeferredValue: throwInvalidHookError,
  useTransition: throwInvalidHookError,
  useSyncExternalStore: throwInvalidHookError,
  useId: throwInvalidHookError,
  useHostTransitionStatus: throwInvalidHookError,
  useFormState: throwInvalidHookError,
  useActionState: throwInvalidHookError,
  useOptimistic: throwInvalidHookError,
  useMemoCache: throwInvalidHookError,
  useCacheRefresh: throwInvalidHookError,
  useEffectEvent: throwInvalidHookError
}, HooksDispatcherOnMount = {
  readContext,
  use,
  useCallback: mountCallback,
  useContext: readContext,
  useEffect: mountEffect,
  useImperativeHandle: mountImperativeHandle,
  useLayoutEffect: mountLayoutEffect,
  useInsertionEffect: mountInsertionEffect,
  useMemo: mountMemo,
  useReducer: mountReducer,
  useRef: mountRef,
  useState: mountState,
  useDebugValue: mountDebugValue,
  useDeferredValue: mountDeferredValue,
  useTransition: mountTransition,
  useSyncExternalStore: mountSyncExternalStore,
  useId: mountId,
  useHostTransitionStatus,
  useFormState: mountActionState,
  useActionState: mountActionState,
  useOptimistic: mountOptimistic,
  useMemoCache,
  useCacheRefresh: mountRefresh,
  useEffectEvent: mountEvent
}, HooksDispatcherOnUpdate = {
  readContext,
  use,
  useCallback: updateCallback,
  useContext: readContext,
  useEffect: updateEffect,
  useImperativeHandle: updateImperativeHandle,
  useInsertionEffect: updateInsertionEffect,
  useLayoutEffect: updateLayoutEffect,
  useMemo: updateMemo,
  useReducer: updateReducer,
  useRef: updateRef,
  useState: updateState,
  useDebugValue: updateDebugValue,
  useDeferredValue: updateDeferredValue,
  useTransition: updateTransition,
  useSyncExternalStore: updateSyncExternalStore,
  useId: updateId,
  useHostTransitionStatus,
  useFormState: updateActionState,
  useActionState: updateActionState,
  useOptimistic: updateOptimistic,
  useMemoCache,
  useCacheRefresh: updateRefresh,
  useEffectEvent: updateEvent
}, HooksDispatcherOnRerender = {
  readContext,
  use,
  useCallback: updateCallback,
  useContext: readContext,
  useEffect: updateEffect,
  useImperativeHandle: updateImperativeHandle,
  useInsertionEffect: updateInsertionEffect,
  useLayoutEffect: updateLayoutEffect,
  useMemo: updateMemo,
  useReducer: rerenderReducer,
  useRef: updateRef,
  useState: rerenderState,
  useDebugValue: updateDebugValue,
  useDeferredValue: rerenderDeferredValue,
  useTransition: rerenderTransition,
  useSyncExternalStore: updateSyncExternalStore,
  useId: updateId,
  useHostTransitionStatus,
  useFormState: rerenderActionState,
  useActionState: rerenderActionState,
  useOptimistic: rerenderOptimistic,
  useMemoCache,
  useCacheRefresh: updateRefresh,
  useEffectEvent: updateEvent
};

// ../facebook/react/packages/react-reconciler/src/ReactFiberClassComponent.js
function applyDerivedStateFromProps(workInProgress2, ctor, getDerivedStateFromProps, nextProps) {
  let prevState = workInProgress2.memoizedState, partialState = getDerivedStateFromProps(nextProps, prevState), memoizedState = partialState == null ? prevState : assign_default({}, prevState, partialState);
  if (workInProgress2.memoizedState = memoizedState, workInProgress2.lanes === NoLanes) {
    let updateQueue = workInProgress2.updateQueue;
    updateQueue.baseState = memoizedState;
  }
}
var classComponentUpdater = {
  // $FlowFixMe[missing-local-annot]
  enqueueSetState(inst, payload, callback) {
    let fiber = get(inst), lane = requestUpdateLane(fiber), update = createUpdate(lane);
    update.payload = payload, callback != null && (update.callback = callback);
    let root2 = enqueueUpdate2(fiber, update, lane);
    root2 !== null && (startUpdateTimerByLane(lane, "this.setState()", fiber), scheduleUpdateOnFiber2(root2, fiber, lane), entangleTransitions(root2, fiber, lane)), !1;
  },
  enqueueReplaceState(inst, payload, callback) {
    let fiber = get(inst), lane = requestUpdateLane(fiber), update = createUpdate(lane);
    update.tag = ReplaceState, update.payload = payload, callback != null && (update.callback = callback);
    let root2 = enqueueUpdate2(fiber, update, lane);
    root2 !== null && (startUpdateTimerByLane(lane, "this.replaceState()", fiber), scheduleUpdateOnFiber2(root2, fiber, lane), entangleTransitions(root2, fiber, lane)), !1;
  },
  // $FlowFixMe[missing-local-annot]
  enqueueForceUpdate(inst, callback) {
    let fiber = get(inst), lane = requestUpdateLane(fiber), update = createUpdate(lane);
    update.tag = ForceUpdate, callback != null && (update.callback = callback);
    let root2 = enqueueUpdate2(fiber, update, lane);
    root2 !== null && (startUpdateTimerByLane(lane, "this.forceUpdate()", fiber), scheduleUpdateOnFiber2(root2, fiber, lane), entangleTransitions(root2, fiber, lane)), !1;
  }
};
function checkShouldComponentUpdate(workInProgress2, ctor, oldProps, newProps, oldState, newState, nextContext) {
  let instance = workInProgress2.stateNode;
  return typeof instance.shouldComponentUpdate == "function" ? instance.shouldComponentUpdate(
    newProps,
    newState,
    nextContext
  ) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual_default(oldProps, newProps) || !shallowEqual_default(oldState, newState) : !0;
}
function constructClassInstance(workInProgress2, ctor, props) {
  let isLegacyContextConsumer = !1, unmaskedContext = emptyContextObject, context = emptyContextObject, contextType = ctor.contextType;
  if (typeof contextType == "object" && contextType !== null)
    context = readContext(contextType);
  else if (!!0) {
    unmaskedContext = getUnmaskedContext(workInProgress2, ctor, !0);
    let contextTypes = ctor.contextTypes;
    isLegacyContextConsumer = contextTypes != null, context = isLegacyContextConsumer ? getMaskedContext(workInProgress2, unmaskedContext) : emptyContextObject;
  }
  let instance = new ctor(props, context), state = workInProgress2.memoizedState = instance.state !== null && instance.state !== void 0 ? instance.state : null;
  return instance.updater = classComponentUpdater, workInProgress2.stateNode = instance, set(instance, workInProgress2), isLegacyContextConsumer && cacheContext(workInProgress2, unmaskedContext, context), instance;
}
function callComponentWillMount(workInProgress2, instance) {
  let oldState = instance.state;
  typeof instance.componentWillMount == "function" && instance.componentWillMount(), typeof instance.UNSAFE_componentWillMount == "function" && instance.UNSAFE_componentWillMount(), oldState !== instance.state && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
}
function callComponentWillReceiveProps(workInProgress2, instance, newProps, nextContext) {
  let oldState = instance.state;
  typeof instance.componentWillReceiveProps == "function" && instance.componentWillReceiveProps(newProps, nextContext), typeof instance.UNSAFE_componentWillReceiveProps == "function" && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext), instance.state !== oldState && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
}
function mountClassInstance(workInProgress2, ctor, newProps, renderLanes2) {
  let instance = workInProgress2.stateNode;
  instance.props = newProps, instance.state = workInProgress2.memoizedState, instance.refs = {}, initializeUpdateQueue(workInProgress2);
  let contextType = ctor.contextType;
  if (typeof contextType == "object" && contextType !== null)
    instance.context = readContext(contextType);
  else if (!0)
    instance.context = emptyContextObject;
  else {
    let unmaskedContext = getUnmaskedContext(workInProgress2, ctor, !0);
    instance.context = getMaskedContext(workInProgress2, unmaskedContext);
  }
  instance.state = workInProgress2.memoizedState;
  let getDerivedStateFromProps = ctor.getDerivedStateFromProps;
  typeof getDerivedStateFromProps == "function" && (applyDerivedStateFromProps(
    workInProgress2,
    ctor,
    getDerivedStateFromProps,
    newProps
  ), instance.state = workInProgress2.memoizedState), typeof ctor.getDerivedStateFromProps != "function" && typeof instance.getSnapshotBeforeUpdate != "function" && (typeof instance.UNSAFE_componentWillMount == "function" || typeof instance.componentWillMount == "function") && (callComponentWillMount(workInProgress2, instance), processUpdateQueue(workInProgress2, newProps, instance, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), instance.state = workInProgress2.memoizedState), typeof instance.componentDidMount == "function" && (workInProgress2.flags |= Update | LayoutStatic);
}
function resumeMountClassInstance(workInProgress2, ctor, newProps, renderLanes2) {
  let instance = workInProgress2.stateNode, unresolvedOldProps = workInProgress2.memoizedProps, oldProps = resolveClassComponentProps(ctor, unresolvedOldProps);
  instance.props = oldProps;
  let oldContext = instance.context, contextType = ctor.contextType, nextContext = emptyContextObject;
  if (typeof contextType == "object" && contextType !== null)
    nextContext = readContext(contextType);
  else if (!!0) {
    let nextLegacyUnmaskedContext = getUnmaskedContext(
      workInProgress2,
      ctor,
      !0
    );
    nextContext = getMaskedContext(workInProgress2, nextLegacyUnmaskedContext);
  }
  let getDerivedStateFromProps = ctor.getDerivedStateFromProps, hasNewLifecycles = typeof getDerivedStateFromProps == "function" || typeof instance.getSnapshotBeforeUpdate == "function", didReceiveNewProps = workInProgress2.pendingProps !== unresolvedOldProps;
  !hasNewLifecycles && (typeof instance.UNSAFE_componentWillReceiveProps == "function" || typeof instance.componentWillReceiveProps == "function") && (didReceiveNewProps || oldContext !== nextContext) && callComponentWillReceiveProps(
    workInProgress2,
    instance,
    newProps,
    nextContext
  ), resetHasForceUpdateBeforeProcessing();
  let oldState = workInProgress2.memoizedState, newState = instance.state = oldState;
  if (processUpdateQueue(workInProgress2, newProps, instance, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), newState = workInProgress2.memoizedState, !didReceiveNewProps && oldState === newState && !hasContextChanged() && !checkHasForceUpdateAfterProcessing())
    return typeof instance.componentDidMount == "function" && (workInProgress2.flags |= Update | LayoutStatic), !1;
  typeof getDerivedStateFromProps == "function" && (applyDerivedStateFromProps(
    workInProgress2,
    ctor,
    getDerivedStateFromProps,
    newProps
  ), newState = workInProgress2.memoizedState);
  let shouldUpdate = checkHasForceUpdateAfterProcessing() || checkShouldComponentUpdate(
    workInProgress2,
    ctor,
    oldProps,
    newProps,
    oldState,
    newState,
    nextContext
  );
  return shouldUpdate ? (!hasNewLifecycles && (typeof instance.UNSAFE_componentWillMount == "function" || typeof instance.componentWillMount == "function") && (typeof instance.componentWillMount == "function" && instance.componentWillMount(), typeof instance.UNSAFE_componentWillMount == "function" && instance.UNSAFE_componentWillMount()), typeof instance.componentDidMount == "function" && (workInProgress2.flags |= Update | LayoutStatic)) : (typeof instance.componentDidMount == "function" && (workInProgress2.flags |= Update | LayoutStatic), workInProgress2.memoizedProps = newProps, workInProgress2.memoizedState = newState), instance.props = newProps, instance.state = newState, instance.context = nextContext, shouldUpdate;
}
function updateClassInstance(current3, workInProgress2, ctor, newProps, renderLanes2) {
  let instance = workInProgress2.stateNode;
  cloneUpdateQueue(current3, workInProgress2);
  let unresolvedOldProps = workInProgress2.memoizedProps, oldProps = resolveClassComponentProps(ctor, unresolvedOldProps);
  instance.props = oldProps;
  let unresolvedNewProps = workInProgress2.pendingProps, oldContext = instance.context, contextType = ctor.contextType, nextContext = emptyContextObject;
  if (typeof contextType == "object" && contextType !== null)
    nextContext = readContext(contextType);
  else if (!!0) {
    let nextUnmaskedContext = getUnmaskedContext(workInProgress2, ctor, !0);
    nextContext = getMaskedContext(workInProgress2, nextUnmaskedContext);
  }
  let getDerivedStateFromProps = ctor.getDerivedStateFromProps, hasNewLifecycles = typeof getDerivedStateFromProps == "function" || typeof instance.getSnapshotBeforeUpdate == "function";
  !hasNewLifecycles && (typeof instance.UNSAFE_componentWillReceiveProps == "function" || typeof instance.componentWillReceiveProps == "function") && (unresolvedOldProps !== unresolvedNewProps || oldContext !== nextContext) && callComponentWillReceiveProps(
    workInProgress2,
    instance,
    newProps,
    nextContext
  ), resetHasForceUpdateBeforeProcessing();
  let oldState = workInProgress2.memoizedState, newState = instance.state = oldState;
  if (processUpdateQueue(workInProgress2, newProps, instance, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), newState = workInProgress2.memoizedState, unresolvedOldProps === unresolvedNewProps && oldState === newState && !hasContextChanged() && !checkHasForceUpdateAfterProcessing() && !// prettier-ignore
  // $FlowFixMe[invalid-compare]
  (current3 !== null && current3.dependencies !== null && checkIfContextChanged(current3.dependencies)))
    return typeof instance.componentDidUpdate == "function" && (unresolvedOldProps !== current3.memoizedProps || oldState !== current3.memoizedState) && (workInProgress2.flags |= Update), typeof instance.getSnapshotBeforeUpdate == "function" && (unresolvedOldProps !== current3.memoizedProps || oldState !== current3.memoizedState) && (workInProgress2.flags |= Snapshot), !1;
  typeof getDerivedStateFromProps == "function" && (applyDerivedStateFromProps(
    workInProgress2,
    ctor,
    getDerivedStateFromProps,
    newProps
  ), newState = workInProgress2.memoizedState);
  let shouldUpdate = checkHasForceUpdateAfterProcessing() || checkShouldComponentUpdate(
    workInProgress2,
    ctor,
    oldProps,
    newProps,
    oldState,
    newState,
    nextContext
  ) || // TODO: In some cases, we'll end up checking if context has changed twice,
  // both before and after `shouldComponentUpdate` has been called. Not ideal,
  // but I'm loath to refactor this function. This only happens for memoized
  // components so it's not that common.
  // $FlowFixMe[invalid-compare]
  current3 !== null && current3.dependencies !== null && checkIfContextChanged(current3.dependencies);
  return shouldUpdate ? (!hasNewLifecycles && (typeof instance.UNSAFE_componentWillUpdate == "function" || typeof instance.componentWillUpdate == "function") && (typeof instance.componentWillUpdate == "function" && instance.componentWillUpdate(newProps, newState, nextContext), typeof instance.UNSAFE_componentWillUpdate == "function" && instance.UNSAFE_componentWillUpdate(newProps, newState, nextContext)), typeof instance.componentDidUpdate == "function" && (workInProgress2.flags |= Update), typeof instance.getSnapshotBeforeUpdate == "function" && (workInProgress2.flags |= Snapshot)) : (typeof instance.componentDidUpdate == "function" && (unresolvedOldProps !== current3.memoizedProps || oldState !== current3.memoizedState) && (workInProgress2.flags |= Update), typeof instance.getSnapshotBeforeUpdate == "function" && (unresolvedOldProps !== current3.memoizedProps || oldState !== current3.memoizedState) && (workInProgress2.flags |= Snapshot), workInProgress2.memoizedProps = newProps, workInProgress2.memoizedState = newState), instance.props = newProps, instance.state = newState, instance.context = nextContext, shouldUpdate;
}
function resolveClassComponentProps(Component, baseProps) {
  let newProps = baseProps;
  if ("ref" in baseProps) {
    newProps = {};
    for (let propName in baseProps)
      propName !== "ref" && (newProps[propName] = baseProps[propName]);
  }
  let defaultProps = Component.defaultProps;
  if (defaultProps) {
    newProps === baseProps && (newProps = assign_default({}, newProps));
    for (let propName in defaultProps)
      newProps[propName] === void 0 && (newProps[propName] = defaultProps[propName]);
  }
  return newProps;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberErrorLogger.js
function defaultOnUncaughtError(error, errorInfo) {
  reportGlobalError_default(error);
}
function defaultOnCaughtError(error, errorInfo) {
  console.error(error);
}
function defaultOnRecoverableError(error, errorInfo) {
  reportGlobalError_default(error);
}
function logUncaughtError(root2, errorInfo) {
  try {
    let error = errorInfo.value, onUncaughtError = root2.onUncaughtError;
    onUncaughtError(error, {
      componentStack: errorInfo.stack
    });
  } catch (e) {
    setTimeout(() => {
      throw e;
    });
  }
}
function logCaughtError(root2, boundary, errorInfo) {
  try {
    let error = errorInfo.value, onCaughtError = root2.onCaughtError;
    onCaughtError(error, {
      componentStack: errorInfo.stack,
      errorBoundary: boundary.tag === 1 ? boundary.stateNode : null
    });
  } catch (e) {
    setTimeout(() => {
      throw e;
    });
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberThrow.js
function createRootErrorUpdate(root2, errorInfo, lane) {
  let update = createUpdate(lane);
  return update.tag = CaptureUpdate, update.payload = { element: null }, update.callback = () => {
    logUncaughtError(root2, errorInfo);
  }, update;
}
function createClassErrorUpdate(lane) {
  let update = createUpdate(lane);
  return update.tag = CaptureUpdate, update;
}
function initializeClassErrorUpdate(update, root2, fiber, errorInfo) {
  let getDerivedStateFromError = fiber.type.getDerivedStateFromError;
  if (typeof getDerivedStateFromError == "function") {
    let error = errorInfo.value;
    update.payload = () => getDerivedStateFromError(error), update.callback = () => {
      logCaughtError(root2, fiber, errorInfo);
    };
  }
  let inst = fiber.stateNode;
  inst !== null && typeof inst.componentDidCatch == "function" && (update.callback = function() {
    logCaughtError(root2, fiber, errorInfo), typeof getDerivedStateFromError != "function" && markLegacyErrorBoundaryAsFailed(this);
    {
      let error = errorInfo.value, stack = errorInfo.stack;
      this.componentDidCatch(error, {
        componentStack: stack !== null ? stack : ""
      });
    }
  });
}
function resetSuspendedComponent(sourceFiber, rootRenderLanes) {
  let currentSourceFiber = sourceFiber.alternate;
  currentSourceFiber !== null && propagateParentContextChangesToDeferredTree(
    currentSourceFiber,
    sourceFiber,
    rootRenderLanes
  );
  let tag = sourceFiber.tag;
  if (!!0 && (sourceFiber.mode & 1) === 0 && (tag === 0 || tag === 11 || tag === 15)) {
    let currentSource = sourceFiber.alternate;
    currentSource ? (sourceFiber.updateQueue = currentSource.updateQueue, sourceFiber.memoizedState = currentSource.memoizedState, sourceFiber.lanes = currentSource.lanes) : (sourceFiber.updateQueue = null, sourceFiber.memoizedState = null);
  }
}
function markSuspenseBoundaryShouldCapture(suspenseBoundary, returnFiber, sourceFiber, root2, rootRenderLanes) {
  if (!!0 && (suspenseBoundary.mode & 1) === 0) {
    if (suspenseBoundary === returnFiber)
      suspenseBoundary.flags |= ShouldCapture;
    else {
      if (suspenseBoundary.flags |= DidCapture, sourceFiber.flags |= ForceUpdateForLegacySuspense, sourceFiber.flags &= ~(LifecycleEffectMask | Incomplete), sourceFiber.tag === 1)
        if (sourceFiber.alternate === null)
          sourceFiber.tag = 17;
        else {
          let update = createUpdate(SyncLane);
          update.tag = ForceUpdate, enqueueUpdate2(sourceFiber, update, SyncLane);
        }
      else sourceFiber.tag === 0 && sourceFiber.alternate === null && (sourceFiber.tag = 28);
      sourceFiber.lanes = mergeLanes(sourceFiber.lanes, SyncLane);
    }
    return suspenseBoundary;
  }
  return suspenseBoundary.flags |= ShouldCapture, suspenseBoundary.lanes = rootRenderLanes, suspenseBoundary;
}
function throwException(root2, returnFiber, sourceFiber, value, rootRenderLanes) {
  if (sourceFiber.flags |= Incomplete, !1, value !== null && typeof value == "object" && typeof value.then == "function") {
    let wakeable = value;
    resetSuspendedComponent(sourceFiber, rootRenderLanes);
    let suspenseBoundary = getSuspenseHandler();
    if (suspenseBoundary !== null) {
      switch (suspenseBoundary.tag) {
        case 31:
        case 13:
        case 19: {
          if (getShellBoundary() === null ? renderDidSuspendDelayIfPossible() : suspenseBoundary.alternate === null && renderDidSuspend(), suspenseBoundary.flags &= ~ForceClientRender, markSuspenseBoundaryShouldCapture(
            suspenseBoundary,
            returnFiber,
            sourceFiber,
            root2,
            rootRenderLanes
          ), wakeable === noopSuspenseyCommitThenable)
            suspenseBoundary.flags |= ScheduleRetry;
          else {
            let retryQueue = suspenseBoundary.updateQueue;
            retryQueue === null ? suspenseBoundary.updateQueue = /* @__PURE__ */ new Set([wakeable]) : retryQueue.add(wakeable), attachPingListener(root2, wakeable, rootRenderLanes);
          }
          return !1;
        }
        case 22:
          if (!0) {
            if (suspenseBoundary.flags |= ShouldCapture, wakeable === noopSuspenseyCommitThenable)
              suspenseBoundary.flags |= ScheduleRetry;
            else {
              let offscreenQueue = suspenseBoundary.updateQueue;
              if (offscreenQueue === null) {
                let newOffscreenQueue = {
                  transitions: null,
                  markerInstances: null,
                  retryQueue: /* @__PURE__ */ new Set([wakeable])
                };
                suspenseBoundary.updateQueue = newOffscreenQueue;
              } else {
                let retryQueue = offscreenQueue.retryQueue;
                retryQueue === null ? offscreenQueue.retryQueue = /* @__PURE__ */ new Set([wakeable]) : retryQueue.add(wakeable);
              }
              attachPingListener(root2, wakeable, rootRenderLanes);
            }
            return !1;
          }
      }
      throw new Error(
        `Unexpected Suspense handler tag (${suspenseBoundary.tag}). This is a bug in React.`
      );
    } else {
      if (!0)
        return attachPingListener(root2, wakeable, rootRenderLanes), renderDidSuspendDelayIfPossible(), !1;
      value = new Error(
        "A component suspended while responding to synchronous input. This will cause the UI to be replaced with a loading indicator. To fix, updates that suspend should be wrapped with startTransition."
      );
    }
  }
  if (getIsHydrating2() && !0) {
    let hydrationBoundary = getSuspenseHandler();
    if (hydrationBoundary !== null) {
      if ((hydrationBoundary.flags & ShouldCapture) === NoFlags && (hydrationBoundary.flags |= ForceClientRender), markSuspenseBoundaryShouldCapture(
        hydrationBoundary,
        returnFiber,
        sourceFiber,
        root2,
        rootRenderLanes
      ), value !== HydrationMismatchException) {
        let wrapperError2 = new Error(
          "There was an error while hydrating but React was able to recover by instead client rendering from the nearest Suspense boundary.",
          { cause: value }
        );
        queueHydrationError(
          createCapturedValueAtFiber(wrapperError2, sourceFiber)
        );
      }
      return !1;
    } else {
      if (value !== HydrationMismatchException) {
        let wrapperError2 = new Error(
          "There was an error while hydrating but React was able to recover by instead client rendering the entire root.",
          { cause: value }
        );
        queueHydrationError(
          createCapturedValueAtFiber(wrapperError2, sourceFiber)
        );
      }
      let workInProgress3 = root2.current.alternate;
      workInProgress3.flags |= ShouldCapture;
      let lane = pickArbitraryLane(rootRenderLanes);
      workInProgress3.lanes = mergeLanes(workInProgress3.lanes, lane);
      let rootErrorInfo = createCapturedValueAtFiber(value, sourceFiber), update = createRootErrorUpdate(
        workInProgress3.stateNode,
        rootErrorInfo,
        // This should never actually get logged due to the recovery.
        lane
      );
      return enqueueCapturedUpdate(workInProgress3, update), renderDidError(), !1;
    }
  }
  let wrapperError = new Error(
    "There was an error during concurrent rendering but React was able to recover by instead synchronously rendering the entire root.",
    { cause: value }
  );
  if (queueConcurrentError(createCapturedValueAtFiber(wrapperError, sourceFiber)), renderDidError(), returnFiber === null)
    return !0;
  let errorInfo = createCapturedValueAtFiber(value, sourceFiber), workInProgress2 = returnFiber;
  do {
    switch (workInProgress2.tag) {
      case 3: {
        workInProgress2.flags |= ShouldCapture;
        let lane = pickArbitraryLane(rootRenderLanes);
        workInProgress2.lanes = mergeLanes(workInProgress2.lanes, lane);
        let update = createRootErrorUpdate(
          workInProgress2.stateNode,
          errorInfo,
          lane
        );
        return enqueueCapturedUpdate(workInProgress2, update), !1;
      }
      case 1:
        let ctor = workInProgress2.type, instance = workInProgress2.stateNode;
        if ((workInProgress2.flags & DidCapture) === NoFlags && (typeof ctor.getDerivedStateFromError == "function" || instance !== null && typeof instance.componentDidCatch == "function" && !isAlreadyFailedLegacyErrorBoundary(instance))) {
          workInProgress2.flags |= ShouldCapture;
          let lane = pickArbitraryLane(rootRenderLanes);
          workInProgress2.lanes = mergeLanes(workInProgress2.lanes, lane);
          let update = createClassErrorUpdate(lane);
          return initializeClassErrorUpdate(update, root2, workInProgress2, errorInfo), enqueueCapturedUpdate(workInProgress2, update), !1;
        }
        break;
      case 22: {
        if (workInProgress2.memoizedState !== null)
          return workInProgress2.flags |= ShouldCapture, !1;
        break;
      }
      default:
        break;
    }
    workInProgress2 = workInProgress2.return;
  } while (workInProgress2 !== null);
  return !1;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberBeginWork.js
var SelectiveHydrationException = new Error(
  "This is not a real error. It's an implementation detail of React's selective hydration feature. If this leaks into userspace, it's a bug in React. Please file an issue."
), didReceiveUpdate = !1;
function reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2) {
  current3 === null ? workInProgress2.child = mountChildFibers(
    workInProgress2,
    null,
    nextChildren,
    renderLanes2
  ) : workInProgress2.child = reconcileChildFibers(
    workInProgress2,
    current3.child,
    nextChildren,
    renderLanes2
  );
}
function forceUnmountCurrentAndReconcile(current3, workInProgress2, nextChildren, renderLanes2) {
  workInProgress2.child = reconcileChildFibers(
    workInProgress2,
    current3.child,
    null,
    renderLanes2
  ), workInProgress2.child = reconcileChildFibers(
    workInProgress2,
    null,
    nextChildren,
    renderLanes2
  );
}
function updateForwardRef(current3, workInProgress2, Component, nextProps, renderLanes2) {
  let render = Component.render, ref = workInProgress2.ref, propsWithoutRef;
  if ("ref" in nextProps) {
    propsWithoutRef = {};
    for (let key in nextProps)
      key !== "ref" && (propsWithoutRef[key] = nextProps[key]);
  } else
    propsWithoutRef = nextProps;
  prepareToReadContext(workInProgress2, renderLanes2), !1;
  let nextChildren = renderWithHooks(
    current3,
    workInProgress2,
    render,
    propsWithoutRef,
    ref,
    renderLanes2
  ), hasId = checkDidRenderIdHook();
  return !1, current3 !== null && !didReceiveUpdate ? (bailoutHooks(current3, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2)) : (getIsHydrating2() && hasId && pushMaterializedTreeId(workInProgress2), workInProgress2.flags |= PerformedWork, reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child);
}
function updateMemoComponent(current3, workInProgress2, Component, nextProps, renderLanes2) {
  if (current3 === null) {
    let type = Component.type;
    if (isSimpleFunctionComponent(type) && Component.compare === null) {
      let resolvedType = type;
      return workInProgress2.tag = 15, workInProgress2.type = resolvedType, updateSimpleMemoComponent(
        current3,
        workInProgress2,
        resolvedType,
        nextProps,
        renderLanes2
      );
    }
    let child = createFiberFromTypeAndProps(
      Component.type,
      null,
      nextProps,
      workInProgress2,
      workInProgress2.mode,
      renderLanes2
    );
    return child.ref = workInProgress2.ref, child.return = workInProgress2, workInProgress2.child = child, child;
  }
  let currentChild = current3.child;
  if (!checkScheduledUpdateOrContext(
    current3,
    renderLanes2
  )) {
    let prevProps = currentChild.memoizedProps, compare = Component.compare;
    if (compare = compare !== null ? compare : shallowEqual_default, compare(prevProps, nextProps) && current3.ref === workInProgress2.ref)
      return bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2);
  }
  workInProgress2.flags |= PerformedWork;
  let newChild = createWorkInProgress(currentChild, nextProps);
  return newChild.ref = workInProgress2.ref, newChild.return = workInProgress2, workInProgress2.child = newChild, newChild;
}
function updateSimpleMemoComponent(current3, workInProgress2, Component, nextProps, renderLanes2) {
  if (current3 !== null) {
    let prevProps = current3.memoizedProps;
    if (shallowEqual_default(prevProps, nextProps) && current3.ref === workInProgress2.ref)
      if (didReceiveUpdate = !1, workInProgress2.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current3, renderLanes2))
        (current3.flags & ForceUpdateForLegacySuspense) !== NoFlags && (didReceiveUpdate = !0);
      else return workInProgress2.lanes = current3.lanes, bailoutOnAlreadyFinishedWork(
        current3,
        workInProgress2,
        renderLanes2
      );
  }
  return updateFunctionComponent(
    current3,
    workInProgress2,
    Component,
    nextProps,
    renderLanes2
  );
}
function updateOffscreenComponent(current3, workInProgress2, renderLanes2, nextProps) {
  let nextChildren = nextProps.children, prevState = current3 !== null ? current3.memoizedState : null;
  if (current3 === null && workInProgress2.stateNode === null) {
    let primaryChildInstance = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    };
    workInProgress2.stateNode = primaryChildInstance;
  }
  if (nextProps.mode === "hidden" || !1) {
    if ((workInProgress2.flags & DidCapture) !== NoFlags) {
      let nextBaseLanes = prevState !== null ? mergeLanes(prevState.baseLanes, renderLanes2) : renderLanes2, remainingChildLanes;
      if (current3 !== null) {
        let currentChild = workInProgress2.child = current3.child, currentChildLanes = NoLanes;
        for (; currentChild !== null; )
          currentChildLanes = mergeLanes(
            mergeLanes(currentChildLanes, currentChild.lanes),
            currentChild.childLanes
          ), currentChild = currentChild.sibling;
        remainingChildLanes = removeLanes(
          currentChildLanes,
          nextBaseLanes
        );
      } else
        remainingChildLanes = NoLanes, workInProgress2.child = null;
      return deferHiddenOffscreenComponent(
        current3,
        workInProgress2,
        nextBaseLanes,
        renderLanes2,
        remainingChildLanes
      );
    }
    if (!!0 && (workInProgress2.mode & 1) === 0) {
      let nextState = {
        baseLanes: NoLanes,
        cachePool: null
      };
      workInProgress2.memoizedState = nextState, current3 !== null && pushTransition(workInProgress2, null, null), reuseHiddenContextOnStack(workInProgress2), pushOffscreenSuspenseHandler(workInProgress2);
    } else if (includesSomeLane(renderLanes2, OffscreenLane)) {
      let nextState = {
        baseLanes: NoLanes,
        cachePool: null
      };
      if (workInProgress2.memoizedState = nextState, current3 !== null) {
        let prevCachePool = prevState !== null ? prevState.cachePool : null;
        pushTransition(workInProgress2, prevCachePool, null);
      }
      prevState !== null ? pushHiddenContext(workInProgress2, prevState) : reuseHiddenContextOnStack(workInProgress2), pushOffscreenSuspenseHandler(workInProgress2);
    } else {
      let remainingChildLanes = workInProgress2.lanes = OffscreenLane, nextBaseLanes = prevState !== null ? mergeLanes(prevState.baseLanes, renderLanes2) : renderLanes2;
      return deferHiddenOffscreenComponent(
        current3,
        workInProgress2,
        nextBaseLanes,
        renderLanes2,
        remainingChildLanes
      );
    }
  } else if (prevState !== null) {
    let prevCachePool = null;
    prevCachePool = prevState.cachePool;
    let transitions = null;
    if (!1) {
      let instance = workInProgress2.stateNode;
      instance !== null && instance._transitions != null && (transitions = Array.from(instance._transitions));
    }
    pushTransition(workInProgress2, prevCachePool, transitions), pushHiddenContext(workInProgress2, prevState), reuseSuspenseHandlerOnStack(workInProgress2), workInProgress2.memoizedState = null;
  } else
    current3 !== null && pushTransition(workInProgress2, null, null), reuseHiddenContextOnStack(workInProgress2), reuseSuspenseHandlerOnStack(workInProgress2);
  return reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function bailoutOffscreenComponent(current3, workInProgress2) {
  if ((current3 === null || current3.tag !== 22) && workInProgress2.stateNode === null) {
    let primaryChildInstance = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    };
    workInProgress2.stateNode = primaryChildInstance;
  }
  return workInProgress2.sibling;
}
function deferHiddenOffscreenComponent(current3, workInProgress2, nextBaseLanes, renderLanes2, remainingChildLanes) {
  let nextState = {
    baseLanes: nextBaseLanes,
    // Save the cache pool so we can resume later.
    cachePool: getOffscreenDeferredCache()
  };
  return workInProgress2.memoizedState = nextState, current3 !== null && pushTransition(workInProgress2, null, null), reuseHiddenContextOnStack(workInProgress2), pushOffscreenSuspenseHandler(workInProgress2), current3 !== null && propagateParentContextChangesToDeferredTree(
    current3,
    workInProgress2,
    renderLanes2
  ), workInProgress2.childLanes = remainingChildLanes, null;
}
function updateLegacyHiddenComponent(current3, workInProgress2, renderLanes2) {
  let nextProps = workInProgress2.pendingProps;
  return updateOffscreenComponent(
    current3,
    workInProgress2,
    renderLanes2,
    nextProps
  );
}
function mountActivityChildren(workInProgress2, nextProps, renderLanes2) {
  let nextChildren = nextProps.children, nextMode = nextProps.mode, mode = workInProgress2.mode, primaryChildFragment = mountWorkInProgressOffscreenFiber(
    {
      mode: nextMode,
      children: nextChildren
    },
    mode,
    renderLanes2
  );
  return primaryChildFragment.ref = workInProgress2.ref, workInProgress2.child = primaryChildFragment, primaryChildFragment.return = workInProgress2, primaryChildFragment;
}
function retryActivityComponentWithoutHydrating(current3, workInProgress2, renderLanes2) {
  reconcileChildFibers(workInProgress2, current3.child, null, renderLanes2);
  let nextProps = workInProgress2.pendingProps, primaryChildFragment = mountActivityChildren(
    workInProgress2,
    nextProps,
    renderLanes2
  );
  return primaryChildFragment.flags |= Placement, popSuspenseHandler(workInProgress2), workInProgress2.memoizedState = null, primaryChildFragment;
}
function mountDehydratedActivityComponent(workInProgress2, activityInstance, renderLanes2) {
  return workInProgress2.lanes = OffscreenLane, null;
}
function updateDehydratedActivityComponent(current3, workInProgress2, didSuspend, nextProps, activityInstance, activityState, renderLanes2) {
  if (pushDehydratedActivitySuspenseHandler(workInProgress2), didSuspend) {
    if (workInProgress2.flags & ForceClientRender)
      return workInProgress2.flags &= ~ForceClientRender, retryActivityComponentWithoutHydrating(
        current3,
        workInProgress2,
        renderLanes2
      );
    if (workInProgress2.memoizedState !== null)
      return workInProgress2.child = current3.child, workInProgress2.flags |= DidCapture, null;
    throw new Error(
      "Client rendering an Activity suspended it again. This is a bug in React."
    );
  } else {
    includesSomeLane(renderLanes2, OffscreenLane) && void 0, didReceiveUpdate || lazilyPropagateParentContextChanges(current3, workInProgress2, renderLanes2);
    let hasContextChanged2 = includesSomeLane(renderLanes2, current3.childLanes);
    if (didReceiveUpdate || hasContextChanged2) {
      if (isCurrentTreeHidden())
        return retryActivityComponentWithoutHydrating(
          current3,
          workInProgress2,
          renderLanes2
        );
      let root2 = getWorkInProgressRoot();
      if (root2 !== null) {
        let attemptHydrationAtLane = getBumpedLaneForHydration(
          root2,
          renderLanes2
        );
        if (attemptHydrationAtLane !== NoLane && attemptHydrationAtLane !== activityState.retryLane)
          throw activityState.retryLane = attemptHydrationAtLane, enqueueConcurrentRenderForLane(current3, attemptHydrationAtLane), scheduleUpdateOnFiber2(root2, current3, attemptHydrationAtLane), SelectiveHydrationException;
      }
      return renderDidSuspendDelayIfPossible(), retryActivityComponentWithoutHydrating(
        current3,
        workInProgress2,
        renderLanes2
      );
    } else {
      reenterHydrationStateFromDehydratedActivityInstance(
        workInProgress2,
        activityInstance,
        activityState.treeContext
      );
      let primaryChildFragment = mountActivityChildren(
        workInProgress2,
        nextProps,
        renderLanes2
      );
      return primaryChildFragment.flags |= Hydrating | PlacementDEV, primaryChildFragment;
    }
  }
}
function updateActivityComponent(current3, workInProgress2, renderLanes2) {
  let nextProps = workInProgress2.pendingProps, didSuspend = (workInProgress2.flags & DidCapture) !== NoFlags;
  if (workInProgress2.flags &= ~DidCapture, current3 === null) {
    if (getIsHydrating2())
      if (nextProps.mode === "hidden") {
        let primaryChildFragment = mountActivityChildren(
          workInProgress2,
          nextProps,
          renderLanes2
        );
        workInProgress2.lanes = OffscreenLane;
        let nextState = {
          baseLanes: NoLanes,
          cachePool: null
        };
        return primaryChildFragment.memoizedState = nextState, bailoutOffscreenComponent(null, primaryChildFragment);
      } else {
        pushDehydratedActivitySuspenseHandler(workInProgress2);
        let dehydrated = claimNextHydratableActivityInstance(workInProgress2);
        return mountDehydratedActivityComponent(
          workInProgress2,
          dehydrated,
          renderLanes2
        );
      }
    return mountActivityChildren(workInProgress2, nextProps, renderLanes2);
  } else {
    let prevState = current3.memoizedState;
    if (prevState !== null) {
      let dehydrated = prevState.dehydrated;
      return updateDehydratedActivityComponent(
        current3,
        workInProgress2,
        didSuspend,
        nextProps,
        dehydrated,
        prevState,
        renderLanes2
      );
    }
    let currentChild = current3.child, nextChildren = nextProps.children, offscreenChildProps = {
      mode: nextProps.mode,
      children: nextChildren
    };
    includesSomeLane(renderLanes2, OffscreenLane) && includesSomeLane(renderLanes2, current3.lanes) && void 0;
    let primaryChildFragment = updateWorkInProgressOffscreenFiber(
      currentChild,
      offscreenChildProps
    );
    return primaryChildFragment.ref = workInProgress2.ref, workInProgress2.child = primaryChildFragment, primaryChildFragment.return = workInProgress2, primaryChildFragment;
  }
}
function updateCacheComponent(current3, workInProgress2, renderLanes2) {
  prepareToReadContext(workInProgress2, renderLanes2);
  let parentCache = readContext(CacheContext);
  if (current3 === null) {
    let freshCache = requestCacheFromPool(renderLanes2), initialState = {
      parent: parentCache,
      cache: freshCache
    };
    workInProgress2.memoizedState = initialState, initializeUpdateQueue(workInProgress2), pushCacheProvider(workInProgress2, freshCache);
  } else {
    includesSomeLane(current3.lanes, renderLanes2) && (cloneUpdateQueue(current3, workInProgress2), processUpdateQueue(workInProgress2, null, null, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction());
    let prevState = current3.memoizedState, nextState = workInProgress2.memoizedState;
    if (prevState.parent !== parentCache) {
      let derivedState = {
        parent: parentCache,
        cache: parentCache
      };
      if (workInProgress2.memoizedState = derivedState, workInProgress2.lanes === NoLanes) {
        let updateQueue = workInProgress2.updateQueue;
        workInProgress2.memoizedState = updateQueue.baseState = derivedState;
      }
      pushCacheProvider(workInProgress2, parentCache);
    } else {
      let nextCache = nextState.cache;
      pushCacheProvider(workInProgress2, nextCache), nextCache !== prevState.cache && propagateContextChange(workInProgress2, CacheContext, renderLanes2);
    }
  }
  let nextChildren = workInProgress2.pendingProps.children;
  return reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updateTracingMarkerComponent(current3, workInProgress2, renderLanes2) {
  if (!!1)
    return null;
  let nextProps = workInProgress2.pendingProps;
  if (current3 === null) {
    let currentTransitions = getPendingTransitions();
    if (currentTransitions !== null) {
      let markerInstance = {
        tag: TransitionTracingMarker,
        transitions: new Set(currentTransitions),
        pendingBoundaries: null,
        name: nextProps.name,
        aborts: null
      };
      workInProgress2.stateNode = markerInstance, workInProgress2.flags |= Passive;
    }
  }
  let instance = workInProgress2.stateNode;
  instance !== null && pushMarkerInstance(workInProgress2, instance);
  let nextChildren = nextProps.children;
  return reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updateFragment(current3, workInProgress2, renderLanes2) {
  let nextChildren = workInProgress2.pendingProps;
  return markRef(current3, workInProgress2), reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updateMode(current3, workInProgress2, renderLanes2) {
  let nextChildren = workInProgress2.pendingProps.children;
  return reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updateProfiler(current3, workInProgress2, renderLanes2) {
  if (!1) {
    workInProgress2.flags |= Passive;
    let stateNode = workInProgress2.stateNode;
    stateNode.effectDuration = -0, stateNode.passiveEffectDuration = -0;
  }
  let nextChildren = workInProgress2.pendingProps.children;
  return reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function markRef(current3, workInProgress2) {
  let ref = workInProgress2.ref;
  if (ref === null)
    current3 !== null && current3.ref !== null && (workInProgress2.flags |= Ref | RefStatic);
  else {
    if (typeof ref != "function" && typeof ref != "object")
      throw new Error(
        "Expected ref to be a function, an object returned by React.createRef(), or undefined/null."
      );
    (current3 === null || current3.ref !== ref) && (workInProgress2.flags |= Ref | RefStatic);
  }
}
function mountIncompleteFunctionComponent(_current, workInProgress2, Component, nextProps, renderLanes2) {
  return resetSuspendedCurrentOnMountInLegacyMode(_current, workInProgress2), workInProgress2.tag = 0, updateFunctionComponent(
    null,
    workInProgress2,
    Component,
    nextProps,
    renderLanes2
  );
}
function updateFunctionComponent(current3, workInProgress2, Component, nextProps, renderLanes2) {
  let context;
  if (!!0 && !!0) {
    let unmaskedContext = getUnmaskedContext(workInProgress2, Component, !0);
    context = getMaskedContext(workInProgress2, unmaskedContext);
  }
  let nextChildren, hasId;
  return prepareToReadContext(workInProgress2, renderLanes2), !1, nextChildren = renderWithHooks(
    current3,
    workInProgress2,
    Component,
    nextProps,
    context,
    renderLanes2
  ), hasId = checkDidRenderIdHook(), !1, current3 !== null && !didReceiveUpdate ? (bailoutHooks(current3, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2)) : (getIsHydrating2() && hasId && pushMaterializedTreeId(workInProgress2), workInProgress2.flags |= PerformedWork, reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child);
}
function replayFunctionComponent(current3, workInProgress2, nextProps, Component, secondArg, renderLanes2) {
  prepareToReadContext(workInProgress2, renderLanes2), !1;
  let nextChildren = replaySuspendedComponentWithHooks(
    current3,
    workInProgress2,
    Component,
    nextProps,
    secondArg
  ), hasId = checkDidRenderIdHook();
  return !1, current3 !== null && !didReceiveUpdate ? (bailoutHooks(current3, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2)) : (getIsHydrating2() && hasId && pushMaterializedTreeId(workInProgress2), workInProgress2.flags |= PerformedWork, reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child);
}
function updateClassComponent(current3, workInProgress2, Component, nextProps, renderLanes2) {
  let hasContext;
  isContextProvider(Component) ? (hasContext = !0, pushContextProvider(workInProgress2)) : hasContext = !1, prepareToReadContext(workInProgress2, renderLanes2);
  let instance = workInProgress2.stateNode, shouldUpdate;
  return instance === null ? (resetSuspendedCurrentOnMountInLegacyMode(current3, workInProgress2), constructClassInstance(workInProgress2, Component, nextProps), mountClassInstance(workInProgress2, Component, nextProps, renderLanes2), shouldUpdate = !0) : current3 === null ? shouldUpdate = resumeMountClassInstance(
    workInProgress2,
    Component,
    nextProps,
    renderLanes2
  ) : shouldUpdate = updateClassInstance(
    current3,
    workInProgress2,
    Component,
    nextProps,
    renderLanes2
  ), finishClassComponent(
    current3,
    workInProgress2,
    Component,
    shouldUpdate,
    hasContext,
    renderLanes2
  );
}
function finishClassComponent(current3, workInProgress2, Component, shouldUpdate, hasContext, renderLanes2) {
  markRef(current3, workInProgress2);
  let didCaptureError = (workInProgress2.flags & DidCapture) !== NoFlags;
  if (!shouldUpdate && !didCaptureError)
    return hasContext && invalidateContextProvider(workInProgress2, Component, !1), bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2);
  let instance = workInProgress2.stateNode, nextChildren;
  return didCaptureError && typeof Component.getDerivedStateFromError != "function" ? (nextChildren = null, !1) : (!1, nextChildren = instance.render(), !1), workInProgress2.flags |= PerformedWork, current3 !== null && didCaptureError ? forceUnmountCurrentAndReconcile(
    current3,
    workInProgress2,
    nextChildren,
    renderLanes2
  ) : reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.memoizedState = instance.state, hasContext && invalidateContextProvider(workInProgress2, Component, !0), workInProgress2.child;
}
function pushHostRootContext(workInProgress2) {
  let root2 = workInProgress2.stateNode;
  root2.pendingContext ? pushTopLevelContextObject(
    workInProgress2,
    root2.pendingContext,
    root2.pendingContext !== root2.context
  ) : root2.context && pushTopLevelContextObject(workInProgress2, root2.context, !1), pushHostContainer(workInProgress2, root2.containerInfo);
}
function updateHostRoot(current3, workInProgress2, renderLanes2) {
  if (pushHostRootContext(workInProgress2), current3 === null)
    throw new Error("Should have a current fiber. This is a bug in React.");
  let nextProps = workInProgress2.pendingProps, prevState = workInProgress2.memoizedState, prevChildren = prevState.element;
  cloneUpdateQueue(current3, workInProgress2), processUpdateQueue(workInProgress2, nextProps, null, renderLanes2);
  let nextState = workInProgress2.memoizedState, root2 = workInProgress2.stateNode;
  pushRootTransition(workInProgress2, root2, renderLanes2), !1;
  let nextCache = nextState.cache;
  pushCacheProvider(workInProgress2, nextCache), nextCache !== prevState.cache && propagateContextChange(workInProgress2, CacheContext, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction();
  let nextChildren = nextState.element;
  if (supportsHydration && prevState.isDehydrated) {
    let overrideState = {
      element: nextChildren,
      isDehydrated: !1,
      cache: nextState.cache
    }, updateQueue = workInProgress2.updateQueue;
    if (updateQueue.baseState = overrideState, workInProgress2.memoizedState = overrideState, workInProgress2.flags & ForceClientRender)
      return mountHostRootWithoutHydrating(
        current3,
        workInProgress2,
        nextChildren,
        renderLanes2
      );
    if (nextChildren !== prevChildren) {
      let recoverableError = createCapturedValueAtFiber(
        new Error(
          "This root received an early update, before anything was able hydrate. Switched the entire root to client rendering."
        ),
        workInProgress2
      );
      return queueHydrationError(recoverableError), mountHostRootWithoutHydrating(
        current3,
        workInProgress2,
        nextChildren,
        renderLanes2
      );
    } else {
      enterHydrationState(workInProgress2);
      let child = mountChildFibers(
        workInProgress2,
        null,
        nextChildren,
        renderLanes2
      );
      workInProgress2.child = child;
      let node = child;
      for (; node; )
        node.flags = node.flags & ~Placement | Hydrating | PlacementDEV, node = node.sibling;
    }
  } else {
    if (resetHydrationState(), nextChildren === prevChildren)
      return bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2);
    reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2);
  }
  return workInProgress2.child;
}
function mountHostRootWithoutHydrating(current3, workInProgress2, nextChildren, renderLanes2) {
  return resetHydrationState(), workInProgress2.flags |= ForceClientRender, reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updateHostComponent(current3, workInProgress2, renderLanes2) {
  current3 === null && tryToClaimNextHydratableInstance(workInProgress2), pushHostContext(workInProgress2);
  let type = workInProgress2.type, nextProps = workInProgress2.pendingProps, prevProps = current3 !== null ? current3.memoizedProps : null, nextChildren = nextProps.children;
  if (shouldSetTextContent(type, nextProps) ? nextChildren = null : prevProps !== null && shouldSetTextContent(type, prevProps) && (workInProgress2.flags |= ContentReset), workInProgress2.memoizedState !== null) {
    let newState = renderTransitionAwareHostComponentWithHooks(
      current3,
      workInProgress2,
      renderLanes2
    );
    isPrimaryRenderer ? HostTransitionContext._currentValue = newState : HostTransitionContext._currentValue2 = newState;
  }
  return markRef(current3, workInProgress2), reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updateHostHoistable(current3, workInProgress2, renderLanes2) {
  if (markRef(current3, workInProgress2), current3 === null) {
    let resource = getResource(
      workInProgress2.type,
      null,
      workInProgress2.pendingProps,
      null
    );
    resource ? workInProgress2.memoizedState = resource : getIsHydrating2() || (workInProgress2.stateNode = createHoistableInstance(
      workInProgress2.type,
      workInProgress2.pendingProps,
      getRootHostContainer(),
      workInProgress2
    ));
  } else
    workInProgress2.memoizedState = getResource(
      workInProgress2.type,
      current3.memoizedProps,
      workInProgress2.pendingProps,
      current3.memoizedState
    );
  return null;
}
function updateHostSingleton(current3, workInProgress2, renderLanes2) {
  pushHostContext(workInProgress2), current3 === null && claimHydratableSingleton(workInProgress2);
  let nextChildren = workInProgress2.pendingProps.children;
  return reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), markRef(current3, workInProgress2), current3 === null && (workInProgress2.flags |= LayoutStatic), workInProgress2.child;
}
function updateHostText(current3, workInProgress2) {
  return current3 === null && tryToClaimNextHydratableTextInstance(workInProgress2), null;
}
function mountLazyComponent(_current, workInProgress2, elementType, renderLanes2) {
  resetSuspendedCurrentOnMountInLegacyMode(_current, workInProgress2);
  let props = workInProgress2.pendingProps, Component = resolveLazy(elementType);
  if (workInProgress2.type = Component, typeof Component == "function")
    if (isFunctionClassComponent(Component)) {
      let resolvedProps = resolveClassComponentProps(Component, props);
      return workInProgress2.tag = 1, updateClassComponent(
        null,
        workInProgress2,
        Component,
        resolvedProps,
        renderLanes2
      );
    } else
      return workInProgress2.tag = 0, updateFunctionComponent(
        null,
        workInProgress2,
        Component,
        props,
        renderLanes2
      );
  else if (Component != null) {
    let $$typeof = Component.$$typeof;
    if ($$typeof === REACT_FORWARD_REF_TYPE)
      return workInProgress2.tag = 11, updateForwardRef(
        null,
        workInProgress2,
        Component,
        props,
        renderLanes2
      );
    if ($$typeof === REACT_MEMO_TYPE)
      return workInProgress2.tag = 14, updateMemoComponent(
        null,
        workInProgress2,
        Component,
        props,
        renderLanes2
      );
    if ($$typeof === REACT_CONTEXT_TYPE)
      return workInProgress2.tag = 10, workInProgress2.type = Component, updateContextProvider(null, workInProgress2, renderLanes2);
  }
  let hint = "", loggedComponent = getComponentNameFromType(Component) || Component;
  throw new Error(
    `Element type is invalid. Received a promise that resolves to: ${loggedComponent}. Lazy element type must resolve to a class or function.${hint}`
  );
}
function mountIncompleteClassComponent(_current, workInProgress2, Component, nextProps, renderLanes2) {
  resetSuspendedCurrentOnMountInLegacyMode(_current, workInProgress2), workInProgress2.tag = 1;
  let hasContext;
  return isContextProvider(Component) ? (hasContext = !0, pushContextProvider(workInProgress2)) : hasContext = !1, prepareToReadContext(workInProgress2, renderLanes2), constructClassInstance(workInProgress2, Component, nextProps), mountClassInstance(workInProgress2, Component, nextProps, renderLanes2), finishClassComponent(
    null,
    workInProgress2,
    Component,
    !0,
    hasContext,
    renderLanes2
  );
}
var SUSPENDED_MARKER = {
  dehydrated: null,
  treeContext: null,
  retryLane: NoLane,
  hydrationErrors: null
};
function mountSuspenseOffscreenState(renderLanes2) {
  return {
    baseLanes: renderLanes2,
    cachePool: getSuspendedCache()
  };
}
function updateSuspenseOffscreenState(prevOffscreenState, renderLanes2) {
  let cachePool = null, prevCachePool = prevOffscreenState.cachePool;
  if (prevCachePool !== null) {
    let parentCache = isPrimaryRenderer ? CacheContext._currentValue : CacheContext._currentValue2;
    prevCachePool.parent !== parentCache ? cachePool = {
      parent: parentCache,
      pool: parentCache
    } : cachePool = prevCachePool;
  } else
    cachePool = getSuspendedCache();
  return {
    baseLanes: mergeLanes(prevOffscreenState.baseLanes, renderLanes2),
    cachePool
  };
}
function shouldRemainOnFallback(current3, workInProgress2, renderLanes2) {
  if (current3 !== null && current3.memoizedState === null)
    return !1;
  let suspenseContext = suspenseStackCursor.current;
  return hasSuspenseListContext(
    suspenseContext,
    ForceSuspenseFallback
  );
}
function getRemainingWorkInPrimaryTree(current3, primaryTreeDidDefer, renderLanes2) {
  let remainingLanes = current3 !== null ? removeLanes(current3.childLanes, renderLanes2) : NoLanes;
  return primaryTreeDidDefer && (remainingLanes = mergeLanes(remainingLanes, peekDeferredLane())), remainingLanes;
}
function updateSuspenseComponent(current3, workInProgress2, renderLanes2) {
  let nextProps = workInProgress2.pendingProps, showFallback = !1, didSuspend = (workInProgress2.flags & DidCapture) !== NoFlags;
  (didSuspend || shouldRemainOnFallback(current3, workInProgress2, renderLanes2)) && (showFallback = !0, workInProgress2.flags &= ~DidCapture);
  let didPrimaryChildrenDefer = (workInProgress2.flags & DidDefer) !== NoFlags;
  if (workInProgress2.flags &= ~DidDefer, current3 === null) {
    if (getIsHydrating2()) {
      showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress2) : pushFallbackTreeSuspenseHandler(workInProgress2);
      let dehydrated = claimNextHydratableSuspenseInstance(workInProgress2);
      return mountDehydratedSuspenseComponent(
        workInProgress2,
        dehydrated,
        renderLanes2
      );
    }
    let nextPrimaryChildren = nextProps.children, nextFallbackChildren = nextProps.fallback;
    if (showFallback) {
      pushFallbackTreeSuspenseHandler(workInProgress2), mountSuspenseFallbackChildren(
        workInProgress2,
        nextPrimaryChildren,
        nextFallbackChildren,
        renderLanes2
      );
      let primaryChildFragment = workInProgress2.child;
      if (primaryChildFragment.memoizedState = mountSuspenseOffscreenState(renderLanes2), primaryChildFragment.childLanes = getRemainingWorkInPrimaryTree(
        current3,
        didPrimaryChildrenDefer,
        renderLanes2
      ), workInProgress2.memoizedState = SUSPENDED_MARKER, !1) {
        let currentTransitions = getPendingTransitions();
        if (currentTransitions !== null) {
          let parentMarkerInstances = getMarkerInstances(), offscreenQueue = primaryChildFragment.updateQueue;
          if (offscreenQueue === null) {
            let newOffscreenQueue = {
              transitions: currentTransitions,
              markerInstances: parentMarkerInstances,
              retryQueue: null
            };
            primaryChildFragment.updateQueue = newOffscreenQueue;
          } else
            offscreenQueue.transitions = currentTransitions, offscreenQueue.markerInstances = parentMarkerInstances;
        }
      }
      return bailoutOffscreenComponent(null, primaryChildFragment);
    } else if (!1) {
      pushFallbackTreeSuspenseHandler(workInProgress2), mountSuspenseFallbackChildren(
        workInProgress2,
        nextPrimaryChildren,
        nextFallbackChildren,
        renderLanes2
      );
      let primaryChildFragment = workInProgress2.child;
      return primaryChildFragment.memoizedState = mountSuspenseOffscreenState(renderLanes2), primaryChildFragment.childLanes = getRemainingWorkInPrimaryTree(
        current3,
        didPrimaryChildrenDefer,
        renderLanes2
      ), workInProgress2.memoizedState = SUSPENDED_MARKER, workInProgress2.lanes = SomeRetryLane, bailoutOffscreenComponent(null, primaryChildFragment);
    } else
      return pushPrimaryTreeSuspenseHandler(workInProgress2), mountSuspensePrimaryChildren(
        workInProgress2,
        nextPrimaryChildren,
        renderLanes2
      );
  } else {
    let prevState = current3.memoizedState;
    if (prevState !== null) {
      let dehydrated = prevState.dehydrated;
      if (dehydrated !== null)
        return updateDehydratedSuspenseComponent(
          current3,
          workInProgress2,
          didSuspend,
          didPrimaryChildrenDefer,
          nextProps,
          dehydrated,
          prevState,
          renderLanes2
        );
    }
    if (showFallback) {
      pushFallbackTreeSuspenseHandler(workInProgress2);
      let nextFallbackChildren = nextProps.fallback, nextPrimaryChildren = nextProps.children;
      updateSuspenseFallbackChildren(
        current3,
        workInProgress2,
        nextPrimaryChildren,
        nextFallbackChildren,
        renderLanes2
      );
      let primaryChildFragment = workInProgress2.child, prevOffscreenState = current3.child.memoizedState;
      if (primaryChildFragment.memoizedState = prevOffscreenState === null ? mountSuspenseOffscreenState(renderLanes2) : updateSuspenseOffscreenState(prevOffscreenState, renderLanes2), !1) {
        let currentTransitions = getPendingTransitions();
        if (currentTransitions !== null) {
          let parentMarkerInstances = getMarkerInstances(), offscreenQueue = primaryChildFragment.updateQueue, currentOffscreenQueue = current3.updateQueue;
          if (offscreenQueue === null) {
            let newOffscreenQueue = {
              transitions: currentTransitions,
              markerInstances: parentMarkerInstances,
              retryQueue: null
            };
            primaryChildFragment.updateQueue = newOffscreenQueue;
          } else if (offscreenQueue === currentOffscreenQueue) {
            let newOffscreenQueue = {
              transitions: currentTransitions,
              markerInstances: parentMarkerInstances,
              retryQueue: currentOffscreenQueue !== null ? currentOffscreenQueue.retryQueue : null
            };
            primaryChildFragment.updateQueue = newOffscreenQueue;
          } else
            offscreenQueue.transitions = currentTransitions, offscreenQueue.markerInstances = parentMarkerInstances;
        }
      }
      return primaryChildFragment.childLanes = getRemainingWorkInPrimaryTree(
        current3,
        didPrimaryChildrenDefer,
        renderLanes2
      ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current3.child, primaryChildFragment);
    } else {
      prevState !== null && includesOnlyRetries(renderLanes2) && includesSomeLane(renderLanes2, current3.lanes) && void 0, pushPrimaryTreeSuspenseHandler(workInProgress2);
      let nextPrimaryChildren = nextProps.children, primaryChildFragment = updateSuspensePrimaryChildren(
        current3,
        workInProgress2,
        nextPrimaryChildren,
        renderLanes2
      );
      return workInProgress2.memoizedState = null, primaryChildFragment;
    }
  }
}
function mountSuspensePrimaryChildren(workInProgress2, primaryChildren, renderLanes2) {
  let mode = workInProgress2.mode, primaryChildFragment = mountWorkInProgressOffscreenFiber(
    {
      mode: "visible",
      children: primaryChildren
    },
    mode,
    renderLanes2
  );
  return primaryChildFragment.return = workInProgress2, workInProgress2.child = primaryChildFragment, primaryChildFragment;
}
function mountSuspenseFallbackChildren(workInProgress2, primaryChildren, fallbackChildren, renderLanes2) {
  let mode = workInProgress2.mode, progressedPrimaryFragment = workInProgress2.child, primaryChildProps = {
    mode: "hidden",
    children: primaryChildren
  }, primaryChildFragment, fallbackChildFragment;
  return !!0 && (mode & 1) === 0 && progressedPrimaryFragment !== null ? (primaryChildFragment = progressedPrimaryFragment, primaryChildFragment.childLanes = NoLanes, primaryChildFragment.pendingProps = primaryChildProps, !1, fallbackChildFragment = createFiberFromFragment(
    fallbackChildren,
    mode,
    renderLanes2,
    null
  )) : (primaryChildFragment = mountWorkInProgressOffscreenFiber(
    primaryChildProps,
    mode,
    NoLanes
  ), fallbackChildFragment = createFiberFromFragment(
    fallbackChildren,
    mode,
    renderLanes2,
    null
  )), primaryChildFragment.return = workInProgress2, fallbackChildFragment.return = workInProgress2, primaryChildFragment.sibling = fallbackChildFragment, workInProgress2.child = primaryChildFragment, fallbackChildFragment;
}
function mountWorkInProgressOffscreenFiber(offscreenProps, mode, renderLanes2) {
  return createFiberFromOffscreen(offscreenProps, mode, NoLanes, null);
}
function updateWorkInProgressOffscreenFiber(current3, offscreenProps) {
  return createWorkInProgress(current3, offscreenProps);
}
function updateSuspensePrimaryChildren(current3, workInProgress2, primaryChildren, renderLanes2) {
  let currentPrimaryChildFragment = current3.child, currentFallbackChildFragment = currentPrimaryChildFragment.sibling, primaryChildFragment = updateWorkInProgressOffscreenFiber(
    currentPrimaryChildFragment,
    {
      mode: "visible",
      children: primaryChildren
    }
  );
  if (!!0 && (workInProgress2.mode & 1) === 0 && (primaryChildFragment.lanes = renderLanes2), primaryChildFragment.return = workInProgress2, primaryChildFragment.sibling = null, currentFallbackChildFragment !== null) {
    let deletions = workInProgress2.deletions;
    deletions === null ? (workInProgress2.deletions = [currentFallbackChildFragment], workInProgress2.flags |= ChildDeletion) : deletions.push(currentFallbackChildFragment);
  }
  return workInProgress2.child = primaryChildFragment, primaryChildFragment;
}
function updateSuspenseFallbackChildren(current3, workInProgress2, primaryChildren, fallbackChildren, renderLanes2) {
  let mode = workInProgress2.mode, currentPrimaryChildFragment = current3.child, currentFallbackChildFragment = currentPrimaryChildFragment.sibling, primaryChildProps = {
    mode: "hidden",
    children: primaryChildren
  }, primaryChildFragment;
  // In legacy mode, we commit the primary tree as if it successfully
  // completed, even though it's in an inconsistent state.
  !!0 && (mode & 1) === 0 && // Make sure we're on the second pass, i.e. the primary child fragment was
  // already cloned. In legacy mode, the only case where this isn't true is
  // when DevTools forces us to display a fallback; we skip the first render
  // pass entirely and go straight to rendering the fallback. (In Concurrent
  // Mode, SuspenseList can also trigger this scenario, but this is a legacy-
  // only codepath.)
  workInProgress2.child !== currentPrimaryChildFragment ? (primaryChildFragment = workInProgress2.child, primaryChildFragment.childLanes = NoLanes, primaryChildFragment.pendingProps = primaryChildProps, !1, workInProgress2.deletions = null) : (primaryChildFragment = updateWorkInProgressOffscreenFiber(
    currentPrimaryChildFragment,
    primaryChildProps
  ), primaryChildFragment.subtreeFlags = currentPrimaryChildFragment.subtreeFlags & StaticMask);
  let fallbackChildFragment;
  return currentFallbackChildFragment !== null ? fallbackChildFragment = createWorkInProgress(
    currentFallbackChildFragment,
    fallbackChildren
  ) : (fallbackChildFragment = createFiberFromFragment(
    fallbackChildren,
    mode,
    renderLanes2,
    null
  ), fallbackChildFragment.flags |= Placement), fallbackChildFragment.return = workInProgress2, primaryChildFragment.return = workInProgress2, primaryChildFragment.sibling = fallbackChildFragment, workInProgress2.child = primaryChildFragment, bailoutOffscreenComponent(null, primaryChildFragment);
}
function retrySuspenseComponentWithoutHydrating(current3, workInProgress2, renderLanes2) {
  reconcileChildFibers(workInProgress2, current3.child, null, renderLanes2);
  let primaryChildren = workInProgress2.pendingProps.children, primaryChildFragment = mountSuspensePrimaryChildren(
    workInProgress2,
    primaryChildren,
    renderLanes2
  );
  return primaryChildFragment.flags |= Placement, workInProgress2.memoizedState = null, primaryChildFragment;
}
function mountSuspenseFallbackAfterRetryWithoutHydrating(current3, workInProgress2, primaryChildren, fallbackChildren, renderLanes2) {
  let fiberMode = workInProgress2.mode, primaryChildFragment = mountWorkInProgressOffscreenFiber(
    {
      mode: "visible",
      children: primaryChildren
    },
    fiberMode,
    NoLanes
  ), fallbackChildFragment = createFiberFromFragment(
    fallbackChildren,
    fiberMode,
    renderLanes2,
    null
  );
  return fallbackChildFragment.flags |= Placement, primaryChildFragment.return = workInProgress2, fallbackChildFragment.return = workInProgress2, primaryChildFragment.sibling = fallbackChildFragment, workInProgress2.child = primaryChildFragment, reconcileChildFibers(workInProgress2, current3.child, null, renderLanes2), fallbackChildFragment;
}
function mountDehydratedSuspenseComponent(workInProgress2, suspenseInstance, renderLanes2) {
  return isSuspenseInstanceFallback(suspenseInstance) ? workInProgress2.lanes = DefaultLane : workInProgress2.lanes = OffscreenLane, null;
}
function updateDehydratedSuspenseComponent(current3, workInProgress2, didSuspend, didPrimaryChildrenDefer, nextProps, suspenseInstance, suspenseState, renderLanes2) {
  if (didSuspend) {
    if (workInProgress2.flags & ForceClientRender)
      return pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags &= ~ForceClientRender, retrySuspenseComponentWithoutHydrating(
        current3,
        workInProgress2,
        renderLanes2
      );
    if (workInProgress2.memoizedState !== null)
      return pushFallbackTreeSuspenseHandler(workInProgress2), workInProgress2.child = current3.child, workInProgress2.flags |= DidCapture, null;
    {
      pushFallbackTreeSuspenseHandler(workInProgress2);
      let nextPrimaryChildren = nextProps.children, nextFallbackChildren = nextProps.fallback;
      mountSuspenseFallbackAfterRetryWithoutHydrating(
        current3,
        workInProgress2,
        nextPrimaryChildren,
        nextFallbackChildren,
        renderLanes2
      );
      let primaryChildFragment = workInProgress2.child;
      return primaryChildFragment.memoizedState = mountSuspenseOffscreenState(renderLanes2), primaryChildFragment.childLanes = getRemainingWorkInPrimaryTree(
        current3,
        didPrimaryChildrenDefer,
        renderLanes2
      ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, primaryChildFragment);
    }
  } else {
    if (pushPrimaryTreeSuspenseHandler(workInProgress2), includesSomeLane(renderLanes2, OffscreenLane) && void 0, isSuspenseInstanceFallback(suspenseInstance)) {
      let digest, message, stack = null, componentStack = null;
      if ({ digest } = getSuspenseInstanceFallbackErrorDetails(suspenseInstance), digest !== "") {
        let error;
        error = new Error(
          "The server could not finish this Suspense boundary, likely due to an error during server rendering. Switched to client rendering."
        ), error.stack = "", error.digest = digest;
        let capturedValue = createCapturedValueFromError(
          error,
          componentStack === void 0 ? null : componentStack
        );
        queueHydrationError(capturedValue);
      }
      return retrySuspenseComponentWithoutHydrating(
        current3,
        workInProgress2,
        renderLanes2
      );
    }
    didReceiveUpdate || lazilyPropagateParentContextChanges(current3, workInProgress2, renderLanes2);
    let hasContextChanged2 = includesSomeLane(renderLanes2, current3.childLanes);
    if (didReceiveUpdate || hasContextChanged2) {
      if (isCurrentTreeHidden())
        return retrySuspenseComponentWithoutHydrating(
          current3,
          workInProgress2,
          renderLanes2
        );
      let root2 = getWorkInProgressRoot();
      if (root2 !== null) {
        let attemptHydrationAtLane = getBumpedLaneForHydration(
          root2,
          renderLanes2
        );
        if (attemptHydrationAtLane !== NoLane && attemptHydrationAtLane !== suspenseState.retryLane)
          throw suspenseState.retryLane = attemptHydrationAtLane, enqueueConcurrentRenderForLane(current3, attemptHydrationAtLane), scheduleUpdateOnFiber2(root2, current3, attemptHydrationAtLane), SelectiveHydrationException;
      }
      return isSuspenseInstancePending(suspenseInstance) || renderDidSuspendDelayIfPossible(), retrySuspenseComponentWithoutHydrating(
        current3,
        workInProgress2,
        renderLanes2
      );
    } else {
      if (isSuspenseInstancePending(suspenseInstance))
        return workInProgress2.flags |= DidCapture | Callback, workInProgress2.child = current3.child, null;
      {
        reenterHydrationStateFromDehydratedSuspenseInstance(
          workInProgress2,
          suspenseInstance,
          suspenseState.treeContext
        );
        let primaryChildren = nextProps.children, primaryChildFragment = mountSuspensePrimaryChildren(
          workInProgress2,
          primaryChildren,
          renderLanes2
        );
        return primaryChildFragment.flags |= Hydrating | PlacementDEV, primaryChildFragment;
      }
    }
  }
}
function scheduleSuspenseWorkOnFiber(fiber, renderLanes2, propagationRoot) {
  fiber.lanes = mergeLanes(fiber.lanes, renderLanes2);
  let alternate = fiber.alternate;
  alternate !== null && (alternate.lanes = mergeLanes(alternate.lanes, renderLanes2)), scheduleContextWorkOnParentPath(fiber.return, renderLanes2, propagationRoot);
}
function propagateSuspenseContextChange(workInProgress2, firstChild, renderLanes2) {
  let node = firstChild;
  for (; node !== null; ) {
    if (node.tag === 13)
      node.memoizedState !== null && scheduleSuspenseWorkOnFiber(node, renderLanes2, workInProgress2);
    else if (node.tag === 19)
      scheduleSuspenseWorkOnFiber(node, renderLanes2, workInProgress2);
    else if (node.child !== null) {
      node.child.return = node, node = node.child;
      continue;
    }
    if (node === workInProgress2)
      return;
    for (; node.sibling === null; ) {
      if (node.return === null || node.return === workInProgress2)
        return;
      node = node.return;
    }
    node.sibling.return = node.return, node = node.sibling;
  }
}
function findLastContentRow(firstChild) {
  let row = firstChild, lastContentRow = null;
  for (; row !== null; ) {
    let currentRow = row.alternate;
    currentRow !== null && findFirstSuspended(currentRow) === null && (lastContentRow = row), row = row.sibling;
  }
  return lastContentRow;
}
function initSuspenseListRenderState(workInProgress2, isBackwards, tail, lastContentRow, tailMode, treeForkCount2) {
  let renderState = workInProgress2.memoizedState;
  renderState === null ? workInProgress2.memoizedState = {
    isBackwards,
    rendering: null,
    renderingStartTime: 0,
    last: lastContentRow,
    tail,
    tailMode,
    treeForkCount: treeForkCount2
  } : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount2);
}
function reverseChildren(fiber) {
  let row = fiber.child;
  for (fiber.child = null; row !== null; ) {
    let nextRow = row.sibling;
    row.sibling = fiber.child, fiber.child = row, row = nextRow;
  }
}
function updateSuspenseListComponent(current3, workInProgress2, renderLanes2) {
  let nextProps = workInProgress2.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail, newChildren = nextProps.children, suspenseContext = suspenseStackCursor.current;
  if (workInProgress2.flags & DidCapture)
    return pushSuspenseListContext(workInProgress2, suspenseContext), null;
  let shouldForceFallback = hasSuspenseListContext(
    suspenseContext,
    ForceSuspenseFallback
  );
  shouldForceFallback ? (suspenseContext = setShallowSuspenseListContext(
    suspenseContext,
    ForceSuspenseFallback
  ), workInProgress2.flags |= DidCapture) : suspenseContext = setDefaultShallowSuspenseListContext(suspenseContext), pushSuspenseListContext(workInProgress2, suspenseContext), revealOrder === "backwards" && current3 !== null ? (reverseChildren(current3), reconcileChildren(current3, workInProgress2, newChildren, renderLanes2), reverseChildren(current3)) : reconcileChildren(current3, workInProgress2, newChildren, renderLanes2);
  let treeForkCount2 = getIsHydrating2() ? getForksAtLevel(workInProgress2) : 0;
  if (shouldForceFallback || current3 !== null && (current3.flags & DidCapture) !== NoFlags && propagateSuspenseContextChange(
    workInProgress2,
    workInProgress2.child,
    renderLanes2
  ), !!0 && (workInProgress2.mode & 1) === 0)
    workInProgress2.memoizedState = null;
  else
    switch (revealOrder) {
      case "backwards": {
        let lastContentRow = findLastContentRow(workInProgress2.child), tail;
        lastContentRow === null ? (tail = workInProgress2.child, workInProgress2.child = null) : (tail = lastContentRow.sibling, lastContentRow.sibling = null, reverseChildren(workInProgress2)), initSuspenseListRenderState(
          workInProgress2,
          !0,
          // isBackwards
          tail,
          null,
          // last
          tailMode,
          treeForkCount2
        );
        break;
      }
      case "unstable_legacy-backwards": {
        let tail = null, row = workInProgress2.child;
        for (workInProgress2.child = null; row !== null; ) {
          let currentRow = row.alternate;
          if (currentRow !== null && findFirstSuspended(currentRow) === null) {
            workInProgress2.child = row;
            break;
          }
          let nextRow = row.sibling;
          row.sibling = tail, tail = row, row = nextRow;
        }
        initSuspenseListRenderState(
          workInProgress2,
          !0,
          // isBackwards
          tail,
          null,
          // last
          tailMode,
          treeForkCount2
        );
        break;
      }
      case "together": {
        initSuspenseListRenderState(
          workInProgress2,
          !1,
          // isBackwards
          null,
          // tail
          null,
          // last
          void 0,
          treeForkCount2
        );
        break;
      }
      case "independent": {
        workInProgress2.memoizedState = null;
        break;
      }
      default: {
        let lastContentRow = findLastContentRow(workInProgress2.child), tail;
        lastContentRow === null ? (tail = workInProgress2.child, workInProgress2.child = null) : (tail = lastContentRow.sibling, lastContentRow.sibling = null), initSuspenseListRenderState(
          workInProgress2,
          !1,
          // isBackwards
          tail,
          lastContentRow,
          tailMode,
          treeForkCount2
        );
        break;
      }
    }
  return workInProgress2.child;
}
function updateViewTransition(current3, workInProgress2, renderLanes2) {
  if (workInProgress2.stateNode === null) {
    let instance = {
      autoName: null,
      paired: null,
      clones: null,
      ref: null
    };
    workInProgress2.stateNode = instance;
  }
  let pendingProps = workInProgress2.pendingProps;
  pendingProps.name != null && pendingProps.name !== "auto" ? workInProgress2.flags |= current3 === null ? ViewTransitionNamedMount | ViewTransitionNamedStatic : ViewTransitionNamedStatic : getIsHydrating2() && pushMaterializedTreeId(workInProgress2), current3 !== null && current3.memoizedProps.name !== pendingProps.name ? workInProgress2.flags |= Ref | RefStatic : markRef(current3, workInProgress2);
  let nextChildren = pendingProps.children;
  return reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updatePortalComponent(current3, workInProgress2, renderLanes2) {
  pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
  let nextChildren = workInProgress2.pendingProps;
  return current3 === null ? workInProgress2.child = reconcileChildFibers(
    workInProgress2,
    null,
    nextChildren,
    renderLanes2
  ) : reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function updateContextProvider(current3, workInProgress2, renderLanes2) {
  let context = workInProgress2.type, newProps = workInProgress2.pendingProps, newValue = newProps.value;
  pushProvider(workInProgress2, context, newValue);
  let newChildren = newProps.children;
  return reconcileChildren(current3, workInProgress2, newChildren, renderLanes2), workInProgress2.child;
}
function updateContextConsumer(current3, workInProgress2, renderLanes2) {
  let context = workInProgress2.type._context, render = workInProgress2.pendingProps.children;
  prepareToReadContext(workInProgress2, renderLanes2);
  let newValue = readContext(context);
  !1;
  let newChildren;
  return newChildren = render(newValue), !1, workInProgress2.flags |= PerformedWork, reconcileChildren(current3, workInProgress2, newChildren, renderLanes2), workInProgress2.child;
}
function updateScopeComponent(current3, workInProgress2, renderLanes2) {
  let nextChildren = workInProgress2.pendingProps.children;
  return markRef(current3, workInProgress2), reconcileChildren(current3, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
}
function markWorkInProgressReceivedUpdate() {
  didReceiveUpdate = !0;
}
function checkIfWorkInProgressReceivedUpdate() {
  return didReceiveUpdate;
}
function resetSuspendedCurrentOnMountInLegacyMode(current3, workInProgress2) {
  !!0 && (workInProgress2.mode & 1) === 0 && current3 !== null && (current3.alternate = null, workInProgress2.alternate = null, workInProgress2.flags |= Placement);
}
function bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2) {
  if (current3 !== null && (workInProgress2.dependencies = current3.dependencies), !1, markSkippedUpdateLanes(workInProgress2.lanes), !includesSomeLane(renderLanes2, workInProgress2.childLanes))
    if (current3 !== null) {
      if (lazilyPropagateParentContextChanges(current3, workInProgress2, renderLanes2), !includesSomeLane(renderLanes2, workInProgress2.childLanes))
        return null;
    } else
      return null;
  return cloneChildFibers(current3, workInProgress2), workInProgress2.child;
}
function checkScheduledUpdateOrContext(current3, renderLanes2) {
  let updateLanes = current3.lanes;
  if (includesSomeLane(updateLanes, renderLanes2))
    return !0;
  let dependencies = current3.dependencies;
  return !!(dependencies !== null && checkIfContextChanged(dependencies));
}
function attemptEarlyBailoutIfNoScheduledUpdate(current3, workInProgress2, renderLanes2) {
  switch (workInProgress2.tag) {
    case 3: {
      pushHostRootContext(workInProgress2);
      let root2 = workInProgress2.stateNode;
      pushRootTransition(workInProgress2, root2, renderLanes2), !1;
      let cache = current3.memoizedState.cache;
      pushCacheProvider(workInProgress2, cache), resetHydrationState();
      break;
    }
    case 27:
    case 5:
      pushHostContext(workInProgress2);
      break;
    case 1: {
      let Component = workInProgress2.type;
      isContextProvider(Component) && pushContextProvider(workInProgress2);
      break;
    }
    case 4:
      pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
      break;
    case 10: {
      let newValue = workInProgress2.memoizedProps.value, context = workInProgress2.type;
      pushProvider(workInProgress2, context, newValue);
      break;
    }
    case 12:
      if (!1) {
        workInProgress2.flags |= Passive;
        let stateNode = workInProgress2.stateNode;
        stateNode.effectDuration = -0, stateNode.passiveEffectDuration = -0;
      }
      break;
    case 31: {
      if (workInProgress2.memoizedState !== null)
        return workInProgress2.flags |= DidCapture, pushDehydratedActivitySuspenseHandler(workInProgress2), null;
      break;
    }
    case 13: {
      let state = workInProgress2.memoizedState;
      if (state !== null) {
        if (state.dehydrated !== null)
          return pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags |= DidCapture, null;
        let contextChanged = lazilyPropagateParentContextChanges(
          current3,
          workInProgress2,
          renderLanes2
        ), primaryChildLanes = workInProgress2.child.childLanes;
        if (contextChanged || includesSomeLane(renderLanes2, primaryChildLanes))
          return updateSuspenseComponent(current3, workInProgress2, renderLanes2);
        {
          pushPrimaryTreeSuspenseHandler(workInProgress2);
          let child = bailoutOnAlreadyFinishedWork(
            current3,
            workInProgress2,
            renderLanes2
          );
          return child !== null ? child.sibling : null;
        }
      } else
        pushPrimaryTreeSuspenseHandler(workInProgress2);
      break;
    }
    case 19: {
      if (workInProgress2.flags & DidCapture)
        return updateSuspenseListComponent(
          current3,
          workInProgress2,
          renderLanes2
        );
      let didSuspendBefore = (current3.flags & DidCapture) !== NoFlags, hasChildWork = includesSomeLane(
        renderLanes2,
        workInProgress2.childLanes
      );
      if (hasChildWork || (lazilyPropagateParentContextChanges(
        current3,
        workInProgress2,
        renderLanes2
      ), hasChildWork = includesSomeLane(renderLanes2, workInProgress2.childLanes)), didSuspendBefore) {
        if (hasChildWork)
          return updateSuspenseListComponent(
            current3,
            workInProgress2,
            renderLanes2
          );
        workInProgress2.flags |= DidCapture;
      }
      let renderState = workInProgress2.memoizedState;
      if (renderState !== null && (renderState.rendering = null, renderState.tail = null, renderState.lastEffect = null), pushSuspenseListContext(workInProgress2, suspenseStackCursor.current), hasChildWork)
        break;
      return null;
    }
    case 22:
      return workInProgress2.lanes = NoLanes, updateOffscreenComponent(
        current3,
        workInProgress2,
        renderLanes2,
        workInProgress2.pendingProps
      );
    case 24: {
      let cache = current3.memoizedState.cache;
      pushCacheProvider(workInProgress2, cache);
      break;
    }
    case 25:
      if (!1) {
        let instance = workInProgress2.stateNode;
        instance !== null && pushMarkerInstance(workInProgress2, instance);
        break;
      }
    case 23:
      if (!1)
        return workInProgress2.lanes = NoLanes, updateLegacyHiddenComponent(
          current3,
          workInProgress2,
          renderLanes2
        );
  }
  return bailoutOnAlreadyFinishedWork(current3, workInProgress2, renderLanes2);
}
function beginWork(current3, workInProgress2, renderLanes2) {
  if (current3 !== null) {
    let oldProps = current3.memoizedProps, newProps = workInProgress2.pendingProps;
    if (oldProps !== newProps || hasContextChanged())
      didReceiveUpdate = !0;
    else {
      if (!checkScheduledUpdateOrContext(
        current3,
        renderLanes2
      ) && // If this is the second pass of an error or suspense boundary, there
      // may not be work scheduled on `current`, so we check for this flag.
      (workInProgress2.flags & DidCapture) === NoFlags)
        return didReceiveUpdate = !1, attemptEarlyBailoutIfNoScheduledUpdate(
          current3,
          workInProgress2,
          renderLanes2
        );
      (current3.flags & ForceUpdateForLegacySuspense) !== NoFlags ? didReceiveUpdate = !0 : didReceiveUpdate = !1;
    }
  } else if (didReceiveUpdate = !1, getIsHydrating2() && isForkedChild(workInProgress2)) {
    let slotIndex = workInProgress2.index, numberOfForks = getForksAtLevel(workInProgress2);
    pushTreeId(workInProgress2, numberOfForks, slotIndex);
  }
  switch (workInProgress2.lanes = NoLanes, workInProgress2.tag) {
    case 16: {
      let elementType = workInProgress2.elementType;
      return mountLazyComponent(
        current3,
        workInProgress2,
        elementType,
        renderLanes2
      );
    }
    case 0: {
      let Component = workInProgress2.type;
      return updateFunctionComponent(
        current3,
        workInProgress2,
        Component,
        workInProgress2.pendingProps,
        renderLanes2
      );
    }
    case 1: {
      let Component = workInProgress2.type, unresolvedProps = workInProgress2.pendingProps, resolvedProps = resolveClassComponentProps(
        Component,
        unresolvedProps
      );
      return updateClassComponent(
        current3,
        workInProgress2,
        Component,
        resolvedProps,
        renderLanes2
      );
    }
    case 3:
      return updateHostRoot(current3, workInProgress2, renderLanes2);
    case 26:
      if (supportsResources)
        return updateHostHoistable(current3, workInProgress2, renderLanes2);
    // Fall through
    case 27:
      if (supportsSingletons)
        return updateHostSingleton(current3, workInProgress2, renderLanes2);
    // Fall through
    case 5:
      return updateHostComponent(current3, workInProgress2, renderLanes2);
    case 6:
      return updateHostText(current3, workInProgress2);
    case 13:
      return updateSuspenseComponent(current3, workInProgress2, renderLanes2);
    case 4:
      return updatePortalComponent(current3, workInProgress2, renderLanes2);
    case 11:
      return updateForwardRef(
        current3,
        workInProgress2,
        workInProgress2.type,
        workInProgress2.pendingProps,
        renderLanes2
      );
    case 7:
      return updateFragment(current3, workInProgress2, renderLanes2);
    case 8:
      return updateMode(current3, workInProgress2, renderLanes2);
    case 12:
      return updateProfiler(current3, workInProgress2, renderLanes2);
    case 10:
      return updateContextProvider(current3, workInProgress2, renderLanes2);
    case 9:
      return updateContextConsumer(current3, workInProgress2, renderLanes2);
    case 14:
      return updateMemoComponent(
        current3,
        workInProgress2,
        workInProgress2.type,
        workInProgress2.pendingProps,
        renderLanes2
      );
    case 15:
      return updateSimpleMemoComponent(
        current3,
        workInProgress2,
        workInProgress2.type,
        workInProgress2.pendingProps,
        renderLanes2
      );
    case 17: {
      if (!0)
        break;
      let Component = workInProgress2.type, unresolvedProps = workInProgress2.pendingProps, resolvedProps = resolveClassComponentProps(
        Component,
        unresolvedProps
      );
      return mountIncompleteClassComponent(
        current3,
        workInProgress2,
        Component,
        resolvedProps,
        renderLanes2
      );
    }
    case 28: {
      if (!0)
        break;
      let Component = workInProgress2.type, unresolvedProps = workInProgress2.pendingProps, resolvedProps = resolveClassComponentProps(
        Component,
        unresolvedProps
      );
      return mountIncompleteFunctionComponent(
        current3,
        workInProgress2,
        Component,
        resolvedProps,
        renderLanes2
      );
    }
    case 19:
      return updateSuspenseListComponent(current3, workInProgress2, renderLanes2);
    case 21: {
      if (!1)
        return updateScopeComponent(current3, workInProgress2, renderLanes2);
      break;
    }
    case 31:
      return updateActivityComponent(current3, workInProgress2, renderLanes2);
    case 22:
      return updateOffscreenComponent(
        current3,
        workInProgress2,
        renderLanes2,
        workInProgress2.pendingProps
      );
    case 23: {
      if (!1)
        return updateLegacyHiddenComponent(
          current3,
          workInProgress2,
          renderLanes2
        );
      break;
    }
    case 24:
      return updateCacheComponent(current3, workInProgress2, renderLanes2);
    case 25: {
      if (!1)
        return updateTracingMarkerComponent(
          current3,
          workInProgress2,
          renderLanes2
        );
      break;
    }
    case 30: {
      if (!0)
        return updateViewTransition(current3, workInProgress2, renderLanes2);
      break;
    }
    case 29:
      throw workInProgress2.pendingProps;
  }
  throw new Error(
    `Unknown unit of work tag (${workInProgress2.tag}). This error is likely caused by a bug in React. Please file an issue.`
  );
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberScope.js
function getSuspenseFallbackChild(fiber) {
  return fiber.child.sibling.child;
}
var emptyObject = {};
function collectScopedNodes(node, fn, scopedNodes) {
  if (!1) {
    if (node.tag === 5) {
      let { type, memoizedProps, stateNode } = node, instance = stateNode;
      // $FlowFixMe[invalid-compare]
      instance !== null && fn(type, memoizedProps || emptyObject, instance) === !0 && scopedNodes.push(instance);
    }
    let child = node.child;
    isFiberSuspenseAndTimedOut(node) && (child = getSuspenseFallbackChild(node)), child !== null && collectScopedNodesFromChildren(child, fn, scopedNodes);
  }
}
function collectFirstScopedNode(node, fn) {
  if (!1) {
    if (node.tag === 5) {
      let { type, memoizedProps, stateNode } = node, instance = stateNode;
      if (instance !== null && fn(type, memoizedProps, instance) === !0)
        return instance;
    }
    let child = node.child;
    if (isFiberSuspenseAndTimedOut(node) && (child = getSuspenseFallbackChild(node)), child !== null)
      return collectFirstScopedNodeFromChildren(child, fn);
  }
  return null;
}
function collectScopedNodesFromChildren(startingChild, fn, scopedNodes) {
  let child = startingChild;
  for (; child !== null; )
    collectScopedNodes(child, fn, scopedNodes), child = child.sibling;
}
function collectFirstScopedNodeFromChildren(startingChild, fn) {
  let child = startingChild;
  for (; child !== null; ) {
    let scopedNode = collectFirstScopedNode(child, fn);
    if (scopedNode !== null)
      return scopedNode;
    child = child.sibling;
  }
  return null;
}
function collectNearestContextValues(node, context, childContextValues) {
  if (node.tag === 10 && node.type === context) {
    let contextValue = node.memoizedProps.value;
    childContextValues.push(contextValue);
  } else {
    let child = node.child;
    isFiberSuspenseAndTimedOut(node) && (child = getSuspenseFallbackChild(node)), child !== null && collectNearestChildContextValues(child, context, childContextValues);
  }
}
function collectNearestChildContextValues(startingChild, context, childContextValues) {
  let child = startingChild;
  for (; child !== null; )
    collectNearestContextValues(child, context, childContextValues), child = child.sibling;
}
function DO_NOT_USE_queryAllNodes(fn) {
  let currentFiber = getInstanceFromScope(this);
  if (currentFiber === null)
    return null;
  let child = currentFiber.child, scopedNodes = [];
  return child !== null && collectScopedNodesFromChildren(child, fn, scopedNodes), scopedNodes.length === 0 ? null : scopedNodes;
}
function DO_NOT_USE_queryFirstNode(fn) {
  let currentFiber = getInstanceFromScope(this);
  if (currentFiber === null)
    return null;
  let child = currentFiber.child;
  return child !== null ? collectFirstScopedNodeFromChildren(child, fn) : null;
}
function containsNode2(node) {
  let fiber = getClosestInstanceFromNode(node);
  for (; fiber !== null; ) {
    if (fiber.tag === 21 && fiber.stateNode === this)
      return !0;
    fiber = fiber.return;
  }
  return !1;
}
function getChildContextValues(context) {
  let currentFiber = getInstanceFromScope(this);
  if (currentFiber === null)
    return [];
  let child = currentFiber.child, childContextValues = [];
  return child !== null && collectNearestChildContextValues(child, context, childContextValues), childContextValues;
}
function createScopeInstance() {
  return {
    DO_NOT_USE_queryAllNodes,
    DO_NOT_USE_queryFirstNode,
    containsNode: containsNode2,
    getChildContextValues
  };
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberCompleteWork.js
function markUpdate(workInProgress2) {
  workInProgress2.flags |= Update;
}
function markCloned(workInProgress2) {
  supportsPersistence && (workInProgress2.flags |= Cloned);
}
function doesRequireClone(current3, completedWork) {
  if (current3 !== null && current3.child === completedWork.child)
    return !1;
  if ((completedWork.flags & ChildDeletion) !== NoFlags)
    return !0;
  let child = completedWork.child;
  for (; child !== null; ) {
    let checkedFlags = Cloned | Visibility | Placement | ChildDeletion;
    if ((child.flags & checkedFlags) !== NoFlags || (child.subtreeFlags & checkedFlags) !== NoFlags)
      return !0;
    child = child.sibling;
  }
  return !1;
}
function appendAllChildren(parent, workInProgress2, needsVisibilityToggle, isHidden) {
  if (supportsMutation) {
    let node = workInProgress2.child;
    for (; node !== null; ) {
      if (node.tag === 5 || node.tag === 6)
        appendInitialChild(parent, node.stateNode);
      else if (!(node.tag === 4 || // $FlowFixMe[constant-condition]
      supportsSingletons && node.tag === 27)) {
        if (node.child !== null) {
          node.child.return = node, node = node.child;
          continue;
        }
      }
      if (node === workInProgress2)
        return;
      for (; node.sibling === null; ) {
        if (node.return === null || node.return === workInProgress2)
          return;
        node = node.return;
      }
      node.sibling.return = node.return, node = node.sibling;
    }
  } else if (supportsPersistence) {
    let node = workInProgress2.child;
    for (; node !== null; ) {
      if (node.tag === 5) {
        let instance = node.stateNode;
        if (needsVisibilityToggle && isHidden) {
          let props = node.memoizedProps, type = node.type;
          instance = cloneHiddenInstance(instance, type, props);
        }
        appendInitialChild(parent, instance);
      } else if (node.tag === 6) {
        let instance = node.stateNode;
        if (needsVisibilityToggle && isHidden) {
          let text = node.memoizedProps;
          instance = cloneHiddenTextInstance(instance, text);
        }
        appendInitialChild(parent, instance);
      } else if (node.tag !== 4) {
        if (node.tag === 22 && node.memoizedState !== null) {
          let child = node.child;
          child !== null && (child.return = node), appendAllChildren(
            parent,
            node,
            /* needsVisibilityToggle */
            !0,
            /* isHidden */
            !0
          );
        } else if (node.child !== null) {
          node.child.return = node, node = node.child;
          continue;
        }
      }
      if (node === workInProgress2)
        return;
      for (; node.sibling === null; ) {
        if (node.return === null || node.return === workInProgress2)
          return;
        node = node.return;
      }
      node.sibling.return = node.return, node = node.sibling;
    }
  }
}
function appendAllChildrenToContainer(containerChildSet, workInProgress2, needsVisibilityToggle, isHidden) {
  let hasOffscreenComponentChild = !1;
  if (supportsPersistence) {
    let node = workInProgress2.child;
    for (; node !== null; ) {
      if (node.tag === 5) {
        let instance = node.stateNode;
        if (needsVisibilityToggle && isHidden) {
          let props = node.memoizedProps, type = node.type;
          instance = cloneHiddenInstance(instance, type, props);
        }
        appendChildToContainerChildSet(containerChildSet, instance);
      } else if (node.tag === 6) {
        let instance = node.stateNode;
        if (needsVisibilityToggle && isHidden) {
          let text = node.memoizedProps;
          instance = cloneHiddenTextInstance(instance, text);
        }
        appendChildToContainerChildSet(containerChildSet, instance);
      } else if (node.tag !== 4) {
        if (node.tag === 22 && node.memoizedState !== null) {
          let child = node.child;
          child !== null && (child.return = node), appendAllChildrenToContainer(
            containerChildSet,
            node,
            /* needsVisibilityToggle */
            !0,
            /* isHidden */
            !0
          ), hasOffscreenComponentChild = !0;
        } else if (node.child !== null) {
          node.child.return = node, node = node.child;
          continue;
        }
      }
      if (node = node, node === workInProgress2)
        return hasOffscreenComponentChild;
      for (; node.sibling === null; ) {
        if (node.return === null || node.return === workInProgress2)
          return hasOffscreenComponentChild;
        node = node.return;
      }
      node.sibling.return = node.return, node = node.sibling;
    }
  }
  return hasOffscreenComponentChild;
}
function updateHostContainer(current3, workInProgress2) {
  if (supportsPersistence && doesRequireClone(current3, workInProgress2)) {
    let portalOrRoot = workInProgress2.stateNode, container = portalOrRoot.containerInfo, newChildSet = createContainerChildSet();
    appendAllChildrenToContainer(
      newChildSet,
      workInProgress2,
      /* needsVisibilityToggle */
      !1,
      /* isHidden */
      !1
    ), portalOrRoot.pendingChildren = newChildSet, markUpdate(workInProgress2), finalizeContainerChildren(container, newChildSet);
  }
}
function updateHostComponent2(current3, workInProgress2, type, newProps, renderLanes2) {
  if (supportsMutation) {
    if (current3.memoizedProps === newProps)
      return;
    markUpdate(workInProgress2);
  } else if (supportsPersistence) {
    let currentInstance = current3.stateNode, oldProps = current3.memoizedProps, requiresClone = doesRequireClone(current3, workInProgress2);
    if (!requiresClone && oldProps === newProps) {
      workInProgress2.stateNode = currentInstance;
      return;
    }
    let currentHostContext = getHostContext(), newChildSet = null, hasOffscreenComponentChild = !1;
    requiresClone && !1 && (markCloned(workInProgress2), newChildSet = createContainerChildSet(), hasOffscreenComponentChild = appendAllChildrenToContainer(
      newChildSet,
      workInProgress2,
      /* needsVisibilityToggle */
      !1,
      /* isHidden */
      !1
    ));
    let newInstance = cloneInstance(
      currentInstance,
      type,
      oldProps,
      newProps,
      !requiresClone,
      hasOffscreenComponentChild ? void 0 : newChildSet
    );
    if (newInstance === currentInstance) {
      workInProgress2.stateNode = currentInstance;
      return;
    } else
      markCloned(workInProgress2);
    finalizeInitialChildren(newInstance, type, newProps, currentHostContext) && markUpdate(workInProgress2), workInProgress2.stateNode = newInstance, requiresClone && (!!1 || hasOffscreenComponentChild) && appendAllChildren(
      newInstance,
      workInProgress2,
      /* needsVisibilityToggle */
      !1,
      /* isHidden */
      !1
    );
  }
}
function preloadInstanceAndSuspendIfNeeded(workInProgress2, type, oldProps, newProps, renderLanes2) {
  if (!((workInProgress2.mode & 32) !== 0 && (oldProps === null ? maySuspendCommit(type, newProps) : maySuspendCommitOnUpdate(type, oldProps, newProps)))) {
    workInProgress2.flags &= ~MaySuspendCommit;
    return;
  }
  workInProgress2.flags |= MaySuspendCommit, (includesOnlySuspenseyCommitEligibleLanes(renderLanes2) || maySuspendCommitInSyncRender(type, newProps)) && (preloadInstance(workInProgress2.stateNode, type, newProps) ? workInProgress2.flags |= ShouldSuspendCommit : shouldRemainOnPreviousScreen() ? workInProgress2.flags |= ShouldSuspendCommit : suspendCommit());
}
function preloadResourceAndSuspendIfNeeded(workInProgress2, resource, type, props, renderLanes2) {
  if (!mayResourceSuspendCommit(resource)) {
    workInProgress2.flags &= ~MaySuspendCommit;
    return;
  }
  workInProgress2.flags |= MaySuspendCommit, preloadResource(resource) || (shouldRemainOnPreviousScreen() ? workInProgress2.flags |= ShouldSuspendCommit : suspendCommit());
}
function scheduleRetryEffect(workInProgress2, retryQueue) {
  if (retryQueue !== null && (workInProgress2.flags |= Update), workInProgress2.flags & ScheduleRetry) {
    let retryLane = (
      // TODO: This check should probably be moved into claimNextRetryLane
      // I also suspect that we need some further consolidation of offscreen
      // and retry lanes.
      workInProgress2.tag !== 22 ? claimNextRetryLane() : OffscreenLane
    );
    workInProgress2.lanes = mergeLanes(workInProgress2.lanes, retryLane), markSpawnedRetryLane(retryLane);
  }
}
function updateHostText2(current3, workInProgress2, oldText, newText) {
  if (supportsMutation)
    oldText !== newText && markUpdate(workInProgress2);
  else if (supportsPersistence)
    if (oldText !== newText) {
      let rootContainerInstance = getRootHostContainer(), currentHostContext = getHostContext();
      markCloned(workInProgress2), workInProgress2.stateNode = createTextInstance(
        newText,
        rootContainerInstance,
        currentHostContext,
        workInProgress2
      );
    } else
      workInProgress2.stateNode = current3.stateNode;
}
function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
  if (!getIsHydrating2())
    switch (renderState.tailMode) {
      case "visible":
        break;
      case "collapsed": {
        let tailNode = renderState.tail, lastTailNode = null;
        for (; tailNode !== null; )
          tailNode.alternate !== null && (lastTailNode = tailNode), tailNode = tailNode.sibling;
        lastTailNode === null ? !hasRenderedATailFallback && renderState.tail !== null ? renderState.tail.sibling = null : renderState.tail = null : lastTailNode.sibling = null;
        break;
      }
      default: {
        let tailNode = renderState.tail, lastTailNode = null;
        for (; tailNode !== null; )
          tailNode.alternate !== null && (lastTailNode = tailNode), tailNode = tailNode.sibling;
        lastTailNode === null ? renderState.tail = null : lastTailNode.sibling = null;
        break;
      }
    }
}
function isOnlyNewMounts(tail) {
  let fiber = tail;
  for (; fiber !== null; ) {
    if (fiber.alternate !== null)
      return !1;
    fiber = fiber.sibling;
  }
  return !0;
}
function bubbleProperties(completedWork) {
  let didBailout = completedWork.alternate !== null && completedWork.alternate.child === completedWork.child, newChildLanes = NoLanes, subtreeFlags = NoFlags;
  if (didBailout) {
    if (!1) {
      let treeBaseDuration = completedWork.selfBaseDuration, child = completedWork.child;
      for (; child !== null; )
        newChildLanes = mergeLanes(
          newChildLanes,
          mergeLanes(child.lanes, child.childLanes)
        ), subtreeFlags |= child.subtreeFlags & StaticMask, subtreeFlags |= child.flags & StaticMask, treeBaseDuration += child.treeBaseDuration, child = child.sibling;
      completedWork.treeBaseDuration = treeBaseDuration;
    } else {
      let child = completedWork.child;
      for (; child !== null; )
        newChildLanes = mergeLanes(
          newChildLanes,
          mergeLanes(child.lanes, child.childLanes)
        ), subtreeFlags |= child.subtreeFlags & StaticMask, subtreeFlags |= child.flags & StaticMask, child.return = completedWork, child = child.sibling;
    }
    completedWork.subtreeFlags |= subtreeFlags;
  } else {
    if (!1) {
      let actualDuration = completedWork.actualDuration, treeBaseDuration = completedWork.selfBaseDuration, child = completedWork.child;
      for (; child !== null; )
        newChildLanes = mergeLanes(
          newChildLanes,
          mergeLanes(child.lanes, child.childLanes)
        ), subtreeFlags |= child.subtreeFlags, subtreeFlags |= child.flags, actualDuration += child.actualDuration, treeBaseDuration += child.treeBaseDuration, child = child.sibling;
      completedWork.actualDuration = actualDuration, completedWork.treeBaseDuration = treeBaseDuration;
    } else {
      let child = completedWork.child;
      for (; child !== null; )
        newChildLanes = mergeLanes(
          newChildLanes,
          mergeLanes(child.lanes, child.childLanes)
        ), subtreeFlags |= child.subtreeFlags, subtreeFlags |= child.flags, child.return = completedWork, child = child.sibling;
    }
    completedWork.subtreeFlags |= subtreeFlags;
  }
  return completedWork.childLanes = newChildLanes, didBailout;
}
function completeDehydratedActivityBoundary(current3, workInProgress2, nextState) {
  let wasHydrated = popHydrationState(workInProgress2);
  if (nextState !== null)
    if (current3 === null) {
      if (!wasHydrated)
        throw new Error(
          "A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React."
        );
      if (prepareToHydrateHostActivityInstance(workInProgress2), bubbleProperties(workInProgress2), !1) {
        let primaryChildFragment = workInProgress2.child;
        primaryChildFragment !== null && (workInProgress2.treeBaseDuration -= primaryChildFragment.treeBaseDuration);
      }
      return !1;
    } else {
      if (resetHydrationState(), (workInProgress2.flags & DidCapture) === NoFlags && (nextState = workInProgress2.memoizedState = null), workInProgress2.flags |= Update, bubbleProperties(workInProgress2), !1) {
        let primaryChildFragment = workInProgress2.child;
        primaryChildFragment !== null && (workInProgress2.treeBaseDuration -= primaryChildFragment.treeBaseDuration);
      }
      return !1;
    }
  else {
    let hydrationErrors2 = upgradeHydrationErrorsToRecoverable();
    if (current3 !== null && current3.memoizedState !== null) {
      let prevState = current3.memoizedState;
      prevState.hydrationErrors = hydrationErrors2;
    }
    return !0;
  }
}
function completeDehydratedSuspenseBoundary(current3, workInProgress2, nextState) {
  let wasHydrated = popHydrationState(workInProgress2);
  if (nextState !== null && nextState.dehydrated !== null)
    if (current3 === null) {
      if (!wasHydrated)
        throw new Error(
          "A dehydrated suspense component was completed without a hydrated node. This is probably a bug in React."
        );
      if (prepareToHydrateHostSuspenseInstance(workInProgress2), bubbleProperties(workInProgress2), !1) {
        let primaryChildFragment = workInProgress2.child;
        primaryChildFragment !== null && (workInProgress2.treeBaseDuration -= primaryChildFragment.treeBaseDuration);
      }
      return !1;
    } else {
      if (resetHydrationState(), (workInProgress2.flags & DidCapture) === NoFlags && (nextState = workInProgress2.memoizedState = null), workInProgress2.flags |= Update, bubbleProperties(workInProgress2), !1) {
        let primaryChildFragment = workInProgress2.child;
        primaryChildFragment !== null && (workInProgress2.treeBaseDuration -= primaryChildFragment.treeBaseDuration);
      }
      return !1;
    }
  else {
    let hydrationErrors2 = upgradeHydrationErrorsToRecoverable();
    if (current3 !== null && current3.memoizedState !== null) {
      let prevState = current3.memoizedState;
      prevState.hydrationErrors = hydrationErrors2;
    }
    return !0;
  }
}
function completeWork(current3, workInProgress2, renderLanes2) {
  let newProps = workInProgress2.pendingProps;
  switch (popTreeContext(workInProgress2), workInProgress2.tag) {
    case 28:
      if (!0)
        break;
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return bubbleProperties(workInProgress2), null;
    case 1: {
      let Component = workInProgress2.type;
      return isContextProvider(Component) && popContext(workInProgress2), bubbleProperties(workInProgress2), null;
    }
    case 3: {
      let fiberRoot = workInProgress2.stateNode;
      !1;
      let previousCache = null;
      current3 !== null && (previousCache = current3.memoizedState.cache);
      let cache = workInProgress2.memoizedState.cache;
      return cache !== previousCache && (workInProgress2.flags |= Passive), popCacheProvider(workInProgress2, cache), !1, popRootTransition(workInProgress2, fiberRoot, renderLanes2), popHostContainer(workInProgress2), popTopLevelContextObject(workInProgress2), fiberRoot.pendingContext && (fiberRoot.context = fiberRoot.pendingContext, fiberRoot.pendingContext = null), (current3 === null || current3.child === null) && (popHydrationState(workInProgress2) ? markUpdate(workInProgress2) : current3 !== null && // Check if this is a client root
      (!current3.memoizedState.isDehydrated || // Check if we reverted to client rendering (e.g. due to an error)
      (workInProgress2.flags & ForceClientRender) !== NoFlags) && (workInProgress2.flags |= Snapshot, upgradeHydrationErrorsToRecoverable())), updateHostContainer(current3, workInProgress2), bubbleProperties(workInProgress2), !1, null;
    }
    case 26:
      if (supportsResources) {
        let type = workInProgress2.type, nextResource = workInProgress2.memoizedState;
        if (current3 === null)
          return markUpdate(workInProgress2), nextResource !== null ? (bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(
            workInProgress2,
            nextResource,
            type,
            newProps,
            renderLanes2
          ), null) : (bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
            workInProgress2,
            type,
            null,
            newProps,
            renderLanes2
          ), null);
        if (nextResource)
          return nextResource !== current3.memoizedState ? (markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(
            workInProgress2,
            nextResource,
            type,
            newProps,
            renderLanes2
          ), null) : (bubbleProperties(workInProgress2), workInProgress2.flags &= ~MaySuspendCommit, null);
        {
          let oldProps = current3.memoizedProps;
          return supportsMutation ? oldProps !== newProps && markUpdate(workInProgress2) : updateHostComponent2(
            current3,
            workInProgress2,
            type,
            newProps,
            renderLanes2
          ), bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
            workInProgress2,
            type,
            oldProps,
            newProps,
            renderLanes2
          ), null;
        }
      }
    case 27:
      if (supportsSingletons) {
        popHostContext(workInProgress2);
        let rootContainerInstance = getRootHostContainer(), type = workInProgress2.type;
        if (current3 !== null && workInProgress2.stateNode != null)
          supportsMutation ? current3.memoizedProps !== newProps && markUpdate(workInProgress2) : updateHostComponent2(
            current3,
            workInProgress2,
            type,
            newProps,
            renderLanes2
          );
        else {
          if (!newProps) {
            if (workInProgress2.stateNode === null)
              throw new Error(
                "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
              );
            return bubbleProperties(workInProgress2), workInProgress2.subtreeFlags &= ~ViewTransitionStatic, null;
          }
          let currentHostContext = getHostContext(), wasHydrated = popHydrationState(workInProgress2), instance;
          wasHydrated ? (prepareToHydrateHostInstance(workInProgress2, currentHostContext), instance = workInProgress2.stateNode) : (instance = resolveSingletonInstance(
            type,
            newProps,
            rootContainerInstance,
            currentHostContext,
            !0
          ), workInProgress2.stateNode = instance, markUpdate(workInProgress2));
        }
        return bubbleProperties(workInProgress2), workInProgress2.subtreeFlags &= ~ViewTransitionStatic, null;
      }
    case 5: {
      popHostContext(workInProgress2);
      let type = workInProgress2.type;
      if (current3 !== null && workInProgress2.stateNode != null)
        updateHostComponent2(
          current3,
          workInProgress2,
          type,
          newProps,
          renderLanes2
        );
      else {
        if (!newProps) {
          if (workInProgress2.stateNode === null)
            throw new Error(
              "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
            );
          return bubbleProperties(workInProgress2), workInProgress2.subtreeFlags &= ~ViewTransitionStatic, null;
        }
        let currentHostContext = getHostContext();
        if (popHydrationState(workInProgress2))
          prepareToHydrateHostInstance(workInProgress2, currentHostContext), finalizeHydratedChildren(
            workInProgress2.stateNode,
            type,
            newProps,
            currentHostContext
          ) && (workInProgress2.flags |= Hydrate);
        else {
          let rootContainerInstance = getRootHostContainer(), instance = createInstance(
            type,
            newProps,
            rootContainerInstance,
            currentHostContext,
            workInProgress2
          );
          markCloned(workInProgress2), appendAllChildren(instance, workInProgress2, !1, !1), workInProgress2.stateNode = instance, finalizeInitialChildren(
            instance,
            type,
            newProps,
            currentHostContext
          ) && markUpdate(workInProgress2);
        }
      }
      return bubbleProperties(workInProgress2), workInProgress2.subtreeFlags &= ~ViewTransitionStatic, preloadInstanceAndSuspendIfNeeded(
        workInProgress2,
        workInProgress2.type,
        current3 === null ? null : current3.memoizedProps,
        workInProgress2.pendingProps,
        renderLanes2
      ), null;
    }
    case 6: {
      let newText = newProps;
      if (current3 && workInProgress2.stateNode != null) {
        let oldText = current3.memoizedProps;
        updateHostText2(current3, workInProgress2, oldText, newText);
      } else {
        if (typeof newText != "string" && workInProgress2.stateNode === null)
          throw new Error(
            "We must have new props for new mounts. This error is likely caused by a bug in React. Please file an issue."
          );
        let rootContainerInstance = getRootHostContainer(), currentHostContext = getHostContext();
        popHydrationState(workInProgress2) ? prepareToHydrateHostTextInstance(workInProgress2) : (markCloned(workInProgress2), workInProgress2.stateNode = createTextInstance(
          newText,
          rootContainerInstance,
          currentHostContext,
          workInProgress2
        ));
      }
      return bubbleProperties(workInProgress2), null;
    }
    case 31: {
      let nextState = workInProgress2.memoizedState;
      if (current3 === null || current3.memoizedState !== null) {
        if (!completeDehydratedActivityBoundary(
          current3,
          workInProgress2,
          nextState
        ))
          return workInProgress2.flags & ForceClientRender ? (popSuspenseHandler(workInProgress2), workInProgress2) : (popSuspenseHandler(workInProgress2), null);
        if ((workInProgress2.flags & DidCapture) !== NoFlags)
          throw new Error(
            "Client rendering an Activity suspended it again. This is a bug in React."
          );
      }
      return bubbleProperties(workInProgress2), null;
    }
    case 13: {
      let nextState = workInProgress2.memoizedState;
      if ((current3 === null || current3.memoizedState !== null && current3.memoizedState.dehydrated !== null) && !completeDehydratedSuspenseBoundary(
        current3,
        workInProgress2,
        nextState
      ))
        return workInProgress2.flags & ForceClientRender ? (popSuspenseHandler(workInProgress2), workInProgress2) : (popSuspenseHandler(workInProgress2), null);
      if (popSuspenseHandler(workInProgress2), (workInProgress2.flags & DidCapture) !== NoFlags)
        return workInProgress2.lanes = renderLanes2, !1, workInProgress2;
      let nextDidTimeout = nextState !== null, prevDidTimeout = current3 !== null && current3.memoizedState !== null;
      if (nextDidTimeout) {
        let offscreenFiber = workInProgress2.child, previousCache = null;
        offscreenFiber.alternate !== null && offscreenFiber.alternate.memoizedState !== null && offscreenFiber.alternate.memoizedState.cachePool !== null && (previousCache = offscreenFiber.alternate.memoizedState.cachePool.pool);
        let cache = null;
        offscreenFiber.memoizedState !== null && offscreenFiber.memoizedState.cachePool !== null && (cache = offscreenFiber.memoizedState.cachePool.pool), cache !== previousCache && (offscreenFiber.flags |= Passive);
      }
      if (nextDidTimeout !== prevDidTimeout) {
        if (!1) {
          let offscreenFiber = workInProgress2.child;
          offscreenFiber.flags |= Passive;
        }
        if (nextDidTimeout) {
          let offscreenFiber = workInProgress2.child;
          offscreenFiber.flags |= Visibility;
        }
      }
      let retryQueue = workInProgress2.updateQueue;
      if (scheduleRetryEffect(workInProgress2, retryQueue), !1, bubbleProperties(workInProgress2), !1) {
        let primaryChildFragment = workInProgress2.child;
        primaryChildFragment !== null && (workInProgress2.treeBaseDuration -= primaryChildFragment.treeBaseDuration);
      }
      return null;
    }
    case 4:
      return popHostContainer(workInProgress2), updateHostContainer(current3, workInProgress2), current3 === null && preparePortalMount(workInProgress2.stateNode.containerInfo), workInProgress2.flags |= PortalStatic, bubbleProperties(workInProgress2), null;
    case 10:
      let context = workInProgress2.type;
      return popProvider(context, workInProgress2), bubbleProperties(workInProgress2), null;
    case 17: {
      if (!0)
        break;
      let Component = workInProgress2.type;
      return isContextProvider(Component) && popContext(workInProgress2), bubbleProperties(workInProgress2), null;
    }
    case 19: {
      popSuspenseListContext(workInProgress2);
      let renderState = workInProgress2.memoizedState;
      if (renderState === null)
        return bubbleProperties(workInProgress2), null;
      let didSuspendAlready = (workInProgress2.flags & DidCapture) !== NoFlags, renderedTail = renderState.rendering;
      if (renderedTail === null)
        if (didSuspendAlready)
          cutOffTailIfNeeded(renderState, !1);
        else {
          if (!(renderHasNotSuspendedYet() && (current3 === null || (current3.flags & DidCapture) === NoFlags))) {
            let row = workInProgress2.child;
            for (; row !== null; ) {
              let suspended = findFirstSuspended(row);
              if (suspended !== null) {
                didSuspendAlready = !0, workInProgress2.flags |= DidCapture, cutOffTailIfNeeded(renderState, !1);
                let retryQueue = suspended.updateQueue;
                return workInProgress2.updateQueue = retryQueue, scheduleRetryEffect(workInProgress2, retryQueue), workInProgress2.subtreeFlags = NoFlags, resetChildFibers(workInProgress2, renderLanes2), pushSuspenseListContext(
                  workInProgress2,
                  setShallowSuspenseListContext(
                    suspenseStackCursor.current,
                    ForceSuspenseFallback
                  )
                ), getIsHydrating2() && pushTreeFork(workInProgress2, renderState.treeForkCount), workInProgress2.child;
              }
              row = row.sibling;
            }
          }
          renderState.tail !== null && now() > getRenderTargetTime() && (workInProgress2.flags |= DidCapture, didSuspendAlready = !0, cutOffTailIfNeeded(renderState, !1), workInProgress2.lanes = SomeRetryLane);
        }
      else {
        if (!didSuspendAlready) {
          let suspended = findFirstSuspended(renderedTail);
          if (suspended !== null) {
            workInProgress2.flags |= DidCapture, didSuspendAlready = !0;
            let retryQueue = suspended.updateQueue;
            if (workInProgress2.updateQueue = retryQueue, scheduleRetryEffect(workInProgress2, retryQueue), cutOffTailIfNeeded(renderState, !0), renderState.tail === null && renderState.tailMode !== "collapsed" && renderState.tailMode !== "visible" && !renderedTail.alternate && !getIsHydrating2())
              return bubbleProperties(workInProgress2), null;
          } else // The time it took to render last row is greater than the remaining
          // time we have to render. So rendering one more row would likely
          // exceed it.
          now() * 2 - renderState.renderingStartTime > getRenderTargetTime() && renderLanes2 !== OffscreenLane && (workInProgress2.flags |= DidCapture, didSuspendAlready = !0, cutOffTailIfNeeded(renderState, !1), workInProgress2.lanes = SomeRetryLane);
        }
        if (renderState.isBackwards)
          renderedTail.sibling = workInProgress2.child, workInProgress2.child = renderedTail;
        else {
          let previousSibling = renderState.last;
          previousSibling !== null ? previousSibling.sibling = renderedTail : workInProgress2.child = renderedTail, renderState.last = renderedTail;
        }
      }
      if (renderState.tail !== null) {
        let next = renderState.tail, onlyNewMounts = isOnlyNewMounts(next);
        renderState.rendering = next, renderState.tail = next.sibling, renderState.renderingStartTime = now(), next.sibling = null;
        let suspenseContext = suspenseStackCursor.current;
        return didSuspendAlready ? suspenseContext = setShallowSuspenseListContext(
          suspenseContext,
          ForceSuspenseFallback
        ) : suspenseContext = setDefaultShallowSuspenseListContext(suspenseContext), renderState.tailMode === "visible" || renderState.tailMode === "collapsed" || !onlyNewMounts || // TODO: While hydrating, we still let it suspend the parent. Tail mode hidden has broken
        // hydration anyway right now but this preserves the previous semantics out of caution.
        // Once proper hydration is implemented, this special case should be removed as it should
        // never be needed.
        getIsHydrating2() ? pushSuspenseListContext(workInProgress2, suspenseContext) : pushSuspenseListCatch(workInProgress2, suspenseContext), getIsHydrating2() && pushTreeFork(workInProgress2, renderState.treeForkCount), next;
      }
      return bubbleProperties(workInProgress2), null;
    }
    case 21: {
      if (!1) {
        if (current3 === null) {
          let scopeInstance = createScopeInstance();
          workInProgress2.stateNode = scopeInstance, prepareScopeUpdate(scopeInstance, workInProgress2), workInProgress2.ref !== null && markUpdate(workInProgress2);
        } else
          workInProgress2.ref !== null && markUpdate(workInProgress2);
        return bubbleProperties(workInProgress2), null;
      }
      break;
    }
    case 22:
    case 23: {
      popSuspenseHandler(workInProgress2), popHiddenContext(workInProgress2);
      let nextIsHidden = workInProgress2.memoizedState !== null;
      current3 !== null ? current3.memoizedState !== null !== nextIsHidden && (workInProgress2.flags |= Visibility) : nextIsHidden && (workInProgress2.flags |= Visibility), !nextIsHidden || !!0 && (workInProgress2.mode & 1) === 0 ? bubbleProperties(workInProgress2) : includesSomeLane(renderLanes2, OffscreenLane) && // Also don't bubble if the tree suspended
      (workInProgress2.flags & DidCapture) === NoLanes && (bubbleProperties(workInProgress2), (!!1 || workInProgress2.tag !== 23) && workInProgress2.subtreeFlags & (Placement | Update) && (workInProgress2.flags |= Visibility));
      let offscreenQueue = workInProgress2.updateQueue;
      if (offscreenQueue !== null) {
        let retryQueue = offscreenQueue.retryQueue;
        scheduleRetryEffect(workInProgress2, retryQueue);
      }
      let previousCache = null;
      current3 !== null && current3.memoizedState !== null && current3.memoizedState.cachePool !== null && (previousCache = current3.memoizedState.cachePool.pool);
      let cache = null;
      return workInProgress2.memoizedState !== null && workInProgress2.memoizedState.cachePool !== null && (cache = workInProgress2.memoizedState.cachePool.pool), cache !== previousCache && (workInProgress2.flags |= Passive), popTransition(workInProgress2, current3), null;
    }
    case 24: {
      let previousCache = null;
      current3 !== null && (previousCache = current3.memoizedState.cache);
      let cache = workInProgress2.memoizedState.cache;
      return cache !== previousCache && (workInProgress2.flags |= Passive), popCacheProvider(workInProgress2, cache), bubbleProperties(workInProgress2), null;
    }
    case 25:
      return !1, null;
    case 30: {
      if (!0) {
        if (workInProgress2.flags |= ViewTransitionStatic, !1) {
          let props = workInProgress2.pendingProps;
          props.parentEnter !== void 0 || props.parentExit !== void 0 || props.onParentEnter != null || props.onParentExit != null || props.onGestureParentEnter != null || props.onGestureParentExit != null ? workInProgress2.flags |= ViewTransitionStaticParent : workInProgress2.flags &= ~ViewTransitionStaticParent;
        }
        bubbleProperties(workInProgress2);
      }
      return null;
    }
    case 29:
      if (!!0)
        return null;
  }
  throw new Error(
    `Unknown unit of work tag (${workInProgress2.tag}). This error is likely caused by a bug in React. Please file an issue.`
  );
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberUnwindWork.js
function unwindWork(current3, workInProgress2, renderLanes2) {
  switch (popTreeContext(workInProgress2), workInProgress2.tag) {
    case 1: {
      let Component = workInProgress2.type;
      isContextProvider(Component) && popContext(workInProgress2);
      let flags = workInProgress2.flags;
      return flags & ShouldCapture ? (workInProgress2.flags = flags & ~ShouldCapture | DidCapture, !1, workInProgress2) : null;
    }
    case 3: {
      let root2 = workInProgress2.stateNode, cache2 = workInProgress2.memoizedState.cache;
      popCacheProvider(workInProgress2, cache2), !1, popRootTransition(workInProgress2, root2, renderLanes2), popHostContainer(workInProgress2), popTopLevelContextObject(workInProgress2);
      let flags = workInProgress2.flags;
      return (flags & ShouldCapture) !== NoFlags && (flags & DidCapture) === NoFlags ? (workInProgress2.flags = flags & ~ShouldCapture | DidCapture, workInProgress2) : null;
    }
    case 26:
    case 27:
    case 5:
      return popHostContext(workInProgress2), null;
    case 31: {
      if (workInProgress2.memoizedState !== null) {
        if (popSuspenseHandler(workInProgress2), workInProgress2.alternate === null)
          throw new Error(
            "Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue."
          );
        resetHydrationState();
      }
      let flags = workInProgress2.flags;
      return flags & ShouldCapture ? (workInProgress2.flags = flags & ~ShouldCapture | DidCapture, !1, workInProgress2) : null;
    }
    case 13: {
      popSuspenseHandler(workInProgress2);
      let suspenseState = workInProgress2.memoizedState;
      if (suspenseState !== null && suspenseState.dehydrated !== null) {
        if (workInProgress2.alternate === null)
          throw new Error(
            "Threw in newly mounted dehydrated component. This is likely a bug in React. Please file an issue."
          );
        resetHydrationState();
      }
      let flags = workInProgress2.flags;
      return flags & ShouldCapture ? (workInProgress2.flags = flags & ~ShouldCapture | DidCapture, !1, workInProgress2) : null;
    }
    case 19: {
      popSuspenseListContext(workInProgress2);
      let flags = workInProgress2.flags;
      if (flags & ShouldCapture) {
        workInProgress2.flags = flags & ~ShouldCapture | DidCapture;
        let renderState = workInProgress2.memoizedState;
        return renderState !== null && (renderState.rendering = null, renderState.tail = null), workInProgress2.flags |= Update, workInProgress2;
      }
      return null;
    }
    case 4:
      return popHostContainer(workInProgress2), null;
    case 10:
      let context = workInProgress2.type;
      return popProvider(context, workInProgress2), null;
    case 22:
    case 23: {
      popSuspenseHandler(workInProgress2), popHiddenContext(workInProgress2), popTransition(workInProgress2, current3);
      let flags = workInProgress2.flags;
      return flags & ShouldCapture ? (workInProgress2.flags = flags & ~ShouldCapture | DidCapture, !1, workInProgress2) : null;
    }
    case 24:
      let cache = workInProgress2.memoizedState.cache;
      return popCacheProvider(workInProgress2, cache), null;
    case 25:
      return !1, null;
    default:
      return null;
  }
}
function unwindInterruptedWork(current3, interruptedWork, renderLanes2) {
  switch (popTreeContext(interruptedWork), interruptedWork.tag) {
    case 1: {
      let childContextTypes = interruptedWork.type.childContextTypes;
      childContextTypes != null && popContext(interruptedWork);
      break;
    }
    case 3: {
      let root2 = interruptedWork.stateNode, cache2 = interruptedWork.memoizedState.cache;
      popCacheProvider(interruptedWork, cache2), !1, popRootTransition(interruptedWork, root2, renderLanes2), popHostContainer(interruptedWork), popTopLevelContextObject(interruptedWork);
      break;
    }
    case 26:
    case 27:
    case 5: {
      popHostContext(interruptedWork);
      break;
    }
    case 4:
      popHostContainer(interruptedWork);
      break;
    case 31: {
      interruptedWork.memoizedState !== null && popSuspenseHandler(interruptedWork);
      break;
    }
    case 13:
      popSuspenseHandler(interruptedWork);
      break;
    case 19:
      popSuspenseListContext(interruptedWork);
      break;
    case 10:
      let context = interruptedWork.type;
      popProvider(context, interruptedWork);
      break;
    case 22:
    case 23:
      popSuspenseHandler(interruptedWork), popHiddenContext(interruptedWork), popTransition(interruptedWork, current3);
      break;
    case 24:
      let cache = interruptedWork.memoizedState.cache;
      popCacheProvider(interruptedWork, cache);
      break;
    case 25:
      !1;
      break;
    default:
      break;
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberCommitEffects.js
function shouldProfile(current3) {
  return !1;
}
function commitHookLayoutEffects(finishedWork, hookFlags) {
  shouldProfile(finishedWork) ? (startEffectTimer(), commitHookEffectListMount(hookFlags, finishedWork), recordEffectDuration(finishedWork)) : commitHookEffectListMount(hookFlags, finishedWork);
}
function commitHookLayoutUnmountEffects(finishedWork, nearestMountedAncestor, hookFlags) {
  shouldProfile(finishedWork) ? (startEffectTimer(), commitHookEffectListUnmount(
    hookFlags,
    finishedWork,
    nearestMountedAncestor
  ), recordEffectDuration(finishedWork)) : commitHookEffectListUnmount(
    hookFlags,
    finishedWork,
    nearestMountedAncestor
  );
}
function commitHookEffectListMount(flags, finishedWork) {
  try {
    let updateQueue = finishedWork.updateQueue, lastEffect = updateQueue !== null ? updateQueue.lastEffect : null;
    if (lastEffect !== null) {
      let firstEffect = lastEffect.next, effect = firstEffect;
      do {
        if ((effect.tag & flags) === flags) {
          !1;
          let destroy;
          {
            let create = effect.create, inst = effect.inst;
            destroy = create(), inst.destroy = destroy;
          }
          !1;
        }
        effect = effect.next;
      } while (effect !== firstEffect);
    }
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor) {
  try {
    let updateQueue = finishedWork.updateQueue, lastEffect = updateQueue !== null ? updateQueue.lastEffect : null;
    if (lastEffect !== null) {
      let firstEffect = lastEffect.next, effect = firstEffect;
      do {
        if ((effect.tag & flags) === flags) {
          let inst = effect.inst, destroy = inst.destroy;
          destroy !== void 0 && (inst.destroy = void 0, !1, safelyCallDestroy(finishedWork, nearestMountedAncestor, destroy), !1);
        }
        effect = effect.next;
      } while (effect !== firstEffect);
    }
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHookPassiveMountEffects(finishedWork, hookFlags) {
  shouldProfile(finishedWork) ? (startEffectTimer(), commitHookEffectListMount(hookFlags, finishedWork), recordEffectDuration(finishedWork)) : commitHookEffectListMount(hookFlags, finishedWork);
}
function commitHookPassiveUnmountEffects(finishedWork, nearestMountedAncestor, hookFlags) {
  shouldProfile(finishedWork) ? (startEffectTimer(), commitHookEffectListUnmount(
    hookFlags,
    finishedWork,
    nearestMountedAncestor
  ), recordEffectDuration(finishedWork)) : commitHookEffectListUnmount(
    hookFlags,
    finishedWork,
    nearestMountedAncestor
  );
}
function commitClassLayoutLifecycles(finishedWork, current3) {
  let instance = finishedWork.stateNode;
  if (current3 === null)
    if (shouldProfile(finishedWork)) {
      startEffectTimer();
      try {
        instance.componentDidMount();
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
      recordEffectDuration(finishedWork);
    } else
      try {
        instance.componentDidMount();
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
  else {
    let prevProps = resolveClassComponentProps(
      finishedWork.type,
      current3.memoizedProps
    ), prevState = current3.memoizedState;
    if (shouldProfile(finishedWork)) {
      startEffectTimer();
      try {
        instance.componentDidUpdate(
          prevProps,
          prevState,
          instance.__reactInternalSnapshotBeforeUpdate
        );
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
      recordEffectDuration(finishedWork);
    } else
      try {
        instance.componentDidUpdate(
          prevProps,
          prevState,
          instance.__reactInternalSnapshotBeforeUpdate
        );
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
  }
}
function commitClassDidMount(finishedWork) {
  let instance = finishedWork.stateNode;
  if (typeof instance.componentDidMount == "function")
    try {
      instance.componentDidMount();
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
}
function commitClassCallbacks(finishedWork) {
  let updateQueue = finishedWork.updateQueue;
  if (updateQueue !== null) {
    let instance = finishedWork.stateNode;
    try {
      commitCallbacks(updateQueue, instance);
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
}
function commitClassHiddenCallbacks(finishedWork) {
  let updateQueue = finishedWork.updateQueue;
  if (updateQueue !== null) {
    let instance = finishedWork.stateNode;
    try {
      commitHiddenCallbacks(updateQueue, instance);
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
}
function commitRootCallbacks(finishedWork) {
  let updateQueue = finishedWork.updateQueue;
  if (updateQueue !== null) {
    let instance = null;
    if (finishedWork.child !== null)
      switch (finishedWork.child.tag) {
        case 27:
        case 5:
          instance = finishedWork.child.stateNode;
          break;
        case 1:
          instance = finishedWork.child.stateNode;
          break;
      }
    try {
      commitCallbacks(updateQueue, instance);
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
}
function callGetSnapshotBeforeUpdates(instance, prevProps, prevState) {
  return instance.getSnapshotBeforeUpdate(prevProps, prevState);
}
function commitClassSnapshot(finishedWork, current3) {
  let prevProps = current3.memoizedProps, prevState = current3.memoizedState, instance = finishedWork.stateNode;
  try {
    let resolvedPrevProps = resolveClassComponentProps(
      finishedWork.type,
      prevProps
    ), snapshot;
    snapshot = callGetSnapshotBeforeUpdates(
      instance,
      resolvedPrevProps,
      prevState
    ), instance.__reactInternalSnapshotBeforeUpdate = snapshot;
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function safelyCallComponentWillUnmount(current3, nearestMountedAncestor, instance) {
  if (instance.props = resolveClassComponentProps(
    current3.type,
    current3.memoizedProps
  ), instance.state = current3.memoizedState, shouldProfile(current3)) {
    startEffectTimer();
    try {
      instance.componentWillUnmount();
    } catch (error) {
      captureCommitPhaseError(current3, nearestMountedAncestor, error);
    }
    recordEffectDuration(current3);
  } else
    try {
      instance.componentWillUnmount();
    } catch (error) {
      captureCommitPhaseError(current3, nearestMountedAncestor, error);
    }
}
function commitAttachRef(finishedWork) {
  let ref = finishedWork.ref;
  if (ref !== null) {
    let instanceToUse;
    switch (finishedWork.tag) {
      case 26:
      case 27:
      case 5:
        instanceToUse = finishedWork.stateNode;
        break;
      case 30: {
        if (!0) {
          let instance = finishedWork.stateNode, props = finishedWork.memoizedProps, name = getViewTransitionName(props, instance);
          (instance.ref === null || instance.ref.name !== name) && (instance.ref = createViewTransitionInstance(name)), instanceToUse = instance.ref;
          break;
        }
        instanceToUse = finishedWork.stateNode;
        break;
      }
      case 7:
        if (!0) {
          finishedWork.stateNode === null && (finishedWork.stateNode = createFragmentInstance(finishedWork)), instanceToUse = finishedWork.stateNode;
          break;
        }
      // Fallthrough
      default:
        instanceToUse = finishedWork.stateNode;
    }
    if (typeof ref == "function")
      if (shouldProfile(finishedWork))
        try {
          startEffectTimer(), finishedWork.refCleanup = ref(instanceToUse);
        } finally {
          recordEffectDuration(finishedWork);
        }
      else
        finishedWork.refCleanup = ref(instanceToUse);
    else
      ref.current = instanceToUse;
  }
}
function safelyAttachRef(current3, nearestMountedAncestor) {
  try {
    commitAttachRef(current3);
  } catch (error) {
    captureCommitPhaseError(current3, nearestMountedAncestor, error);
  }
}
function safelyDetachRef(current3, nearestMountedAncestor) {
  let ref = current3.ref, refCleanup = current3.refCleanup;
  if (ref !== null)
    if (typeof refCleanup == "function")
      try {
        if (shouldProfile(current3))
          try {
            startEffectTimer(), refCleanup();
          } finally {
            recordEffectDuration(current3);
          }
        else
          refCleanup();
      } catch (error) {
        captureCommitPhaseError(current3, nearestMountedAncestor, error);
      } finally {
        current3.refCleanup = null;
        let finishedWork = current3.alternate;
        finishedWork != null && (finishedWork.refCleanup = null);
      }
    else if (typeof ref == "function")
      try {
        if (shouldProfile(current3))
          try {
            startEffectTimer(), ref(null);
          } finally {
            recordEffectDuration(current3);
          }
        else
          ref(null);
      } catch (error) {
        captureCommitPhaseError(current3, nearestMountedAncestor, error);
      }
    else
      ref.current = null;
}
function safelyCallDestroy(current3, nearestMountedAncestor, destroy, resource) {
  let destroy_ = resource == null ? destroy : destroy.bind(null, resource);
  try {
    destroy_();
  } catch (error) {
    captureCommitPhaseError(current3, nearestMountedAncestor, error);
  }
}
function commitProfiler(finishedWork, current3, commitStartTime2, effectDuration) {
  let { id, onCommit, onRender } = finishedWork.memoizedProps, phase = current3 === null ? "mount" : "update";
  !1, typeof onRender == "function" && onRender(
    id,
    phase,
    // $FlowFixMe[incompatible-type]: This should be always a number in profiling mode
    finishedWork.actualDuration,
    // $FlowFixMe[incompatible-type]: This should be always a number in profiling mode
    finishedWork.treeBaseDuration,
    // $FlowFixMe[incompatible-type]: This should be always a number in profiling mode
    finishedWork.actualStartTime,
    commitStartTime2
  ), !1;
}
function commitProfilerUpdate(finishedWork, current3, commitStartTime2, effectDuration) {
  if (!1)
    try {
      commitProfiler(finishedWork, current3, commitStartTime2, effectDuration);
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
}
function commitProfilerPostCommitImpl(finishedWork, current3, commitStartTime2, passiveEffectDuration) {
  let { id, onPostCommit } = finishedWork.memoizedProps, phase = current3 === null ? "mount" : "update";
  !1, typeof onPostCommit == "function" && onPostCommit(id, phase, passiveEffectDuration, commitStartTime2);
}
function commitProfilerPostCommit(finishedWork, current3, commitStartTime2, passiveEffectDuration) {
  try {
    commitProfilerPostCommitImpl(
      finishedWork,
      current3,
      commitStartTime2,
      passiveEffectDuration
    );
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberFragmentInstance.js
function commitNewChildToFragmentInstances(fiber, parentFragmentInstances) {
  if (!(fiber.tag !== 5 && fiber.tag !== 27 && !(fiber.tag === 6) || // Only run fragment insertion effects for initial insertions
  fiber.alternate !== null || parentFragmentInstances === null))
    for (let i = 0; i < parentFragmentInstances.length; i++) {
      let fragmentInstance = parentFragmentInstances[i];
      commitNewChildToFragmentInstance(fiber.stateNode, fragmentInstance);
    }
}
function commitFragmentInstanceInsertionEffects(fiber) {
  let parent = fiber.return;
  for (; parent !== null; ) {
    if (isFragmentInstanceParent(parent)) {
      let fragmentInstance = parent.stateNode;
      commitNewChildToFragmentInstance(fiber.stateNode, fragmentInstance);
    }
    if (isFragmentInstanceHostBoundary(parent))
      return;
    parent = parent.return;
  }
}
function commitFragmentInstanceDeletionEffects(fiber) {
  let parent = fiber.return;
  for (; parent !== null; ) {
    if (isFragmentInstanceParent(parent)) {
      let fragmentInstance = parent.stateNode;
      deleteChildFromFragmentInstance(fiber.stateNode, fragmentInstance);
    }
    if (isFragmentInstanceHostBoundary(parent))
      return;
    parent = parent.return;
  }
}
function getParentFragmentInstances(fiber) {
  let parentFragmentInstances = null, parent = fiber.return;
  for (; parent !== null; ) {
    if (isFragmentInstanceParent(parent)) {
      let fragmentInstance = parent.stateNode;
      parentFragmentInstances === null ? parentFragmentInstances = [fragmentInstance] : parentFragmentInstances.push(fragmentInstance);
    }
    if (isFragmentInstanceHostBoundary(parent))
      break;
    parent = parent.return;
  }
  return parentFragmentInstances;
}
function isFragmentInstanceHostBoundary(fiber) {
  return fiber.tag === 5 || fiber.tag === 3 || // $FlowFixMe[constant-condition]
  (supportsSingletons ? fiber.tag === 27 : !1);
}
function isFragmentInstanceParent(fiber) {
  return fiber && fiber.tag === 7 && fiber.stateNode !== null;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberCommitHostEffects.js
function commitHostMount(finishedWork) {
  let type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
  try {
    commitMount(instance, type, props, finishedWork);
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostHydratedInstance(finishedWork) {
  let type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
  try {
    commitHydratedInstance(instance, type, props, finishedWork);
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostUpdate(finishedWork, newProps, oldProps) {
  try {
    commitUpdate(
      finishedWork.stateNode,
      finishedWork.type,
      oldProps,
      newProps,
      finishedWork
    );
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostTextUpdate(finishedWork, newText, oldText) {
  let textInstance = finishedWork.stateNode;
  try {
    commitTextUpdate(textInstance, oldText, newText), trackHostMutation();
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostResetTextContent(finishedWork) {
  let instance = finishedWork.stateNode;
  try {
    resetTextContent(instance), trackHostMutation();
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitShowHideSuspenseBoundary(node, isHidden) {
  try {
    let instance = node.stateNode;
    isHidden ? hideDehydratedBoundary(instance) : unhideDehydratedBoundary(node.stateNode);
  } catch (error) {
    captureCommitPhaseError(node, node.return, error);
  }
}
function commitShowHideHostInstance(node, isHidden) {
  try {
    let instance = node.stateNode;
    isHidden ? hideInstance(instance) : unhideInstance(node.stateNode, node.memoizedProps);
  } catch (error) {
    captureCommitPhaseError(node, node.return, error);
  }
}
function commitShowHideHostTextInstance(node, isHidden) {
  try {
    let instance = node.stateNode;
    isHidden ? hideTextInstance(instance) : unhideTextInstance(instance, node.memoizedProps), trackHostMutation();
  } catch (error) {
    captureCommitPhaseError(node, node.return, error);
  }
}
function isHostParent(fiber) {
  return fiber.tag === 5 || fiber.tag === 3 || // $FlowFixMe[constant-condition]
  (supportsResources ? fiber.tag === 26 : !1) || // $FlowFixMe[constant-condition]
  (supportsSingletons ? fiber.tag === 27 && isSingletonScope(fiber.type) : !1) || fiber.tag === 4;
}
function getHostSibling(fiber) {
  let node = fiber;
  siblings: for (; ; ) {
    for (; node.sibling === null; ) {
      if (node.return === null || isHostParent(node.return))
        return null;
      node = node.return;
    }
    for (node.sibling.return = node.return, node = node.sibling; node.tag !== 5 && node.tag !== 6 && node.tag !== 18; ) {
      if (
        // $FlowFixMe[constant-condition]
        supportsSingletons && node.tag === 27 && isSingletonScope(node.type) || node.flags & Placement || node.child === null || node.tag === 4
      )
        continue siblings;
      node.child.return = node, node = node.child;
    }
    if (!(node.flags & Placement))
      return node.stateNode;
  }
}
function insertOrAppendPlacementNodeIntoContainer(node, before, parent, parentFragmentInstances) {
  let { tag } = node;
  if (tag === 5 || tag === 6) {
    let stateNode = node.stateNode;
    before ? insertInContainerBefore(parent, stateNode, before) : appendChildToContainer(parent, stateNode), commitNewChildToFragmentInstances(node, parentFragmentInstances), trackHostMutation();
    return;
  } else if (tag === 4)
    return;
  supportsSingletons && tag === 27 && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode, before = null));
  let child = node.child;
  if (child !== null) {
    insertOrAppendPlacementNodeIntoContainer(
      child,
      before,
      parent,
      parentFragmentInstances
    );
    let sibling = child.sibling;
    for (; sibling !== null; )
      insertOrAppendPlacementNodeIntoContainer(
        sibling,
        before,
        parent,
        parentFragmentInstances
      ), sibling = sibling.sibling;
  }
}
function insertOrAppendPlacementNode(node, before, parent, parentFragmentInstances) {
  let { tag } = node;
  if (tag === 5 || tag === 6) {
    let stateNode = node.stateNode;
    before ? insertBefore(parent, stateNode, before) : appendChild(parent, stateNode), commitNewChildToFragmentInstances(node, parentFragmentInstances), trackHostMutation();
    return;
  } else if (tag === 4)
    return;
  supportsSingletons && tag === 27 && (commitNewChildToFragmentInstances(node, parentFragmentInstances), parentFragmentInstances = null, isSingletonScope(node.type) && (parent = node.stateNode));
  let child = node.child;
  if (child !== null) {
    insertOrAppendPlacementNode(child, before, parent, parentFragmentInstances);
    let sibling = child.sibling;
    for (; sibling !== null; )
      insertOrAppendPlacementNode(
        sibling,
        before,
        parent,
        parentFragmentInstances
      ), sibling = sibling.sibling;
  }
}
function commitPlacement(finishedWork) {
  let hostParentFiber, parentFiber = finishedWork.return;
  for (; parentFiber !== null; ) {
    if (isHostParent(parentFiber)) {
      hostParentFiber = parentFiber;
      break;
    }
    parentFiber = parentFiber.return;
  }
  let parentFragmentInstances = getParentFragmentInstances(finishedWork);
  if (!supportsMutation) {
    commitImmutablePlacementNodeToFragmentInstances(
      finishedWork,
      parentFragmentInstances
    );
    return;
  }
  if (hostParentFiber == null)
    throw new Error(
      "Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue."
    );
  switch (hostParentFiber.tag) {
    case 27:
      if (supportsSingletons) {
        let parent = hostParentFiber.stateNode, before = getHostSibling(finishedWork);
        insertOrAppendPlacementNode(
          finishedWork,
          before,
          parent,
          parentFragmentInstances
        );
        break;
      }
    case 5: {
      let parent = hostParentFiber.stateNode;
      hostParentFiber.flags & ContentReset && (resetTextContent(parent), hostParentFiber.flags &= ~ContentReset);
      let before = getHostSibling(finishedWork);
      insertOrAppendPlacementNode(
        finishedWork,
        before,
        parent,
        parentFragmentInstances
      );
      break;
    }
    case 3:
    case 4: {
      let parent = hostParentFiber.stateNode.containerInfo, before = getHostSibling(finishedWork);
      insertOrAppendPlacementNodeIntoContainer(
        finishedWork,
        before,
        parent,
        parentFragmentInstances
      );
      break;
    }
    default:
      throw new Error(
        "Invalid host parent fiber. This error is likely caused by a bug in React. Please file an issue."
      );
  }
}
function commitImmutablePlacementNodeToFragmentInstances(finishedWork, parentFragmentInstances) {
  if (!!0)
    return;
  if (finishedWork.tag === 5 || // $FlowFixMe[constant-condition]
  (supportsSingletons ? finishedWork.tag === 27 : !1)) {
    commitNewChildToFragmentInstances(finishedWork, parentFragmentInstances);
    return;
  } else if (finishedWork.tag === 4)
    return;
  let child = finishedWork.child;
  if (child !== null) {
    commitImmutablePlacementNodeToFragmentInstances(
      child,
      parentFragmentInstances
    );
    let sibling = child.sibling;
    for (; sibling !== null; )
      commitImmutablePlacementNodeToFragmentInstances(
        sibling,
        parentFragmentInstances
      ), sibling = sibling.sibling;
  }
}
function commitHostPlacement(finishedWork) {
  try {
    commitPlacement(finishedWork);
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostRemoveChildFromContainer(deletedFiber, nearestMountedAncestor, parentContainer, hostInstance) {
  try {
    removeChildFromContainer(parentContainer, hostInstance), trackHostMutation();
  } catch (error) {
    captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
  }
}
function commitHostRemoveChild(deletedFiber, nearestMountedAncestor, parentInstance, hostInstance) {
  try {
    removeChild(parentInstance, hostInstance), trackHostMutation();
  } catch (error) {
    captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
  }
}
function commitHostRootContainerChildren(root2, finishedWork) {
  let containerInfo = root2.containerInfo, pendingChildren = root2.pendingChildren;
  try {
    replaceContainerChildren(containerInfo, pendingChildren), trackHostMutation();
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostPortalContainerChildren(portal, finishedWork, pendingChildren) {
  let containerInfo = portal.containerInfo;
  try {
    replaceContainerChildren(containerInfo, pendingChildren);
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostHydratedContainer(root2, finishedWork) {
  try {
    commitHydratedContainer(root2.containerInfo);
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostHydratedActivity(activityInstance, finishedWork) {
  try {
    commitHydratedActivityInstance(activityInstance);
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostHydratedSuspense(suspenseInstance, finishedWork) {
  try {
    commitHydratedSuspenseInstance(suspenseInstance);
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostSingletonAcquisition(finishedWork) {
  let singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
  try {
    acquireSingletonInstance(
      finishedWork.type,
      props,
      singleton,
      finishedWork
    );
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostSingletonRelease(releasingWork) {
  releaseSingletonInstance(
    releasingWork.stateNode,
    releasingWork.type,
    releasingWork.memoizedProps
  );
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberCommitViewTransitions.js
var shouldStartViewTransition = !1;
function resetShouldStartViewTransition() {
  shouldStartViewTransition = !1;
}
var appearingViewTransitions = null;
function resetAppearingViewTransitions() {
  appearingViewTransitions = null;
}
function trackAppearingViewTransition(name, state) {
  appearingViewTransitions === null && (appearingViewTransitions = /* @__PURE__ */ new Map()), appearingViewTransitions.set(name, state);
}
function trackEnterViewTransitions(placement) {
  (placement.tag === 30 || (placement.subtreeFlags & ViewTransitionStatic) !== NoFlags) && (shouldStartViewTransition = !0);
}
var viewTransitionCancelableChildren = null;
function pushViewTransitionCancelableScope() {
  let prevChildren = viewTransitionCancelableChildren;
  return viewTransitionCancelableChildren = null, prevChildren;
}
function popViewTransitionCancelableScope(prevChildren) {
  viewTransitionCancelableChildren = prevChildren;
}
var viewTransitionHostInstanceIdx = 0;
function applyViewTransitionToHostInstances(fiber, name, className, collectMeasurements, stopAtNestedViewTransitions) {
  viewTransitionHostInstanceIdx = 0;
  let inViewport = applyViewTransitionToHostInstancesRecursive(
    fiber.child,
    name,
    className,
    collectMeasurements,
    stopAtNestedViewTransitions
  );
  return !1, inViewport;
}
function applyViewTransitionToHostInstancesRecursive(child, name, className, collectMeasurements, stopAtNestedViewTransitions) {
  if (!supportsMutation)
    if (!1) {
      for (; child !== null; ) {
        if (child.tag === 5) {
          let instance = child.stateNode;
          shouldStartViewTransition = !0, applyViewTransitionName(
            instance,
            viewTransitionHostInstanceIdx === 0 ? name : name + "_" + viewTransitionHostInstanceIdx,
            className
          ), viewTransitionHostInstanceIdx++;
        } else child.tag === 22 && child.memoizedState !== null || child.tag === 30 && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(
          child.child,
          name,
          className,
          collectMeasurements,
          stopAtNestedViewTransitions
        );
        child = child.sibling;
      }
      return !0;
    } else
      return !1;
  let inViewport = !1;
  for (; child !== null; ) {
    if (child.tag === 5) {
      let instance = child.stateNode;
      if (collectMeasurements !== null) {
        let measurement = measureInstance(instance);
        collectMeasurements.push(measurement), wasInstanceInViewport(measurement) && (inViewport = !0);
      } else inViewport || wasInstanceInViewport(measureInstance(instance)) && (inViewport = !0);
      shouldStartViewTransition = !0, applyViewTransitionName(
        instance,
        viewTransitionHostInstanceIdx === 0 ? name : (
          // If we have multiple Host Instances below, we add a suffix to the name to give
          // each one a unique name.
          name + "_" + viewTransitionHostInstanceIdx
        ),
        className
      ), viewTransitionHostInstanceIdx++;
    } else child.tag === 22 && child.memoizedState !== null || child.tag === 30 && stopAtNestedViewTransitions || applyViewTransitionToHostInstancesRecursive(
      child.child,
      name,
      className,
      collectMeasurements,
      stopAtNestedViewTransitions
    ) && (inViewport = !0);
    child = child.sibling;
  }
  return inViewport;
}
function restoreViewTransitionOnHostInstances(child, stopAtNestedViewTransitions) {
  if (supportsMutation)
    for (; child !== null; ) {
      if (child.tag === 5) {
        let instance = child.stateNode;
        restoreViewTransitionName(instance, child.memoizedProps);
      } else child.tag === 22 && child.memoizedState !== null || child.tag === 30 && stopAtNestedViewTransitions || restoreViewTransitionOnHostInstances(
        child.child,
        stopAtNestedViewTransitions
      );
      child = child.sibling;
    }
}
function commitAppearingPairViewTransitions(placement) {
  if ((placement.subtreeFlags & ViewTransitionNamedStatic) === NoFlags)
    return;
  let child = placement.child;
  for (; child !== null; ) {
    if (!(child.tag === 22 && child.memoizedState !== null)) {
      if (commitAppearingPairViewTransitions(child), child.tag === 30 && (child.flags & ViewTransitionNamedStatic) !== NoFlags && child.stateNode.paired) {
        let props = child.memoizedProps;
        if (props.name == null || props.name === "auto")
          throw new Error(
            "Found a pair with an auto name. This is a bug in React."
          );
        let name = props.name, className = getViewTransitionClassName(
          props.default,
          props.share
        );
        className !== "none" && (applyViewTransitionToHostInstances(
          child,
          name,
          className,
          null,
          !1
        ) || restoreViewTransitionOnHostInstances(child.child, !1));
      }
    }
    child = child.sibling;
  }
}
function commitParentEnterViewTransitions(parent, gesture) {
  let child = parent.child;
  for (; child !== null; ) {
    if (!(child.tag === 22 && child.memoizedState !== null))
      if (child.tag === 30) {
        let props = child.memoizedProps, hasParentClass = props.parentEnter !== void 0, hasParentHandler = gesture ? props.onGestureParentEnter != null : props.onParentEnter != null;
        if (hasParentClass || hasParentHandler) {
          let relay = !0;
          if (hasParentClass) {
            let state = child.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
              props.default,
              props.parentEnter
            );
            className === "none" ? relay = !1 : (applyViewTransitionToHostInstances(
              child,
              name,
              className,
              null,
              !1
            ), hasParentHandler && (gesture ? scheduleGestureTransitionEvent(
              child,
              props.onGestureParentEnter
            ) : scheduleViewTransitionEvent(child, props.onParentEnter)));
          } else
            gesture ? scheduleGestureTransitionEvent(child, props.onGestureParentEnter) : scheduleViewTransitionEvent(child, props.onParentEnter);
          relay && commitParentEnterViewTransitions(child, gesture);
        }
      } else (child.subtreeFlags & ViewTransitionStaticParent) !== NoFlags && commitParentEnterViewTransitions(child, gesture);
    child = child.sibling;
  }
}
function commitParentExitViewTransitions(parent, gesture) {
  let child = parent.child;
  for (; child !== null; ) {
    if (!(child.tag === 22 && child.memoizedState !== null))
      if (child.tag === 30) {
        let props = child.memoizedProps, hasParentClass = props.parentExit !== void 0, hasParentHandler = gesture ? props.onGestureParentExit != null : props.onParentExit != null;
        if (hasParentClass || hasParentHandler) {
          let relay = !0;
          if (hasParentClass) {
            let state = child.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
              props.default,
              props.parentExit
            );
            className === "none" ? relay = !1 : (applyViewTransitionToHostInstances(
              child,
              name,
              className,
              null,
              !1
            ), hasParentHandler && (gesture ? scheduleGestureTransitionEvent(
              child,
              props.onGestureParentExit
            ) : scheduleViewTransitionEvent(child, props.onParentExit)));
          } else
            gesture ? scheduleGestureTransitionEvent(child, props.onGestureParentExit) : scheduleViewTransitionEvent(child, props.onParentExit);
          relay && commitParentExitViewTransitions(child, gesture);
        }
      } else (child.subtreeFlags & ViewTransitionStaticParent) !== NoFlags && commitParentExitViewTransitions(child, gesture);
    child = child.sibling;
  }
}
function restoreParentEnterOrExitViewTransitions(parent) {
  let child = parent.child;
  for (; child !== null; ) {
    if (!(child.tag === 22 && child.memoizedState !== null))
      if (child.tag === 30) {
        let props = child.memoizedProps, hasParentClass = props.parentEnter !== void 0 || props.parentExit !== void 0, hasParentHandler = props.onParentEnter != null || props.onParentExit != null || props.onGestureParentEnter != null || props.onGestureParentExit != null;
        hasParentClass && restoreViewTransitionOnHostInstances(child.child, !1), (hasParentClass || hasParentHandler) && restoreParentEnterOrExitViewTransitions(child);
      } else (child.subtreeFlags & ViewTransitionStaticParent) !== NoFlags && restoreParentEnterOrExitViewTransitions(child);
    child = child.sibling;
  }
}
function commitEnterViewTransitions(placement, gesture) {
  if (placement.tag === 30) {
    let state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
      props.default,
      state.paired ? props.share : props.enter
    );
    className !== "none" ? applyViewTransitionToHostInstances(
      placement,
      name,
      className,
      null,
      !1
    ) ? (commitAppearingPairViewTransitions(placement), state.paired || (gesture ? scheduleGestureTransitionEvent(placement, props.onGestureEnter) : scheduleViewTransitionEvent(placement, props.onEnter), !1)) : restoreViewTransitionOnHostInstances(placement.child, !1) : commitAppearingPairViewTransitions(placement);
  } else if ((placement.subtreeFlags & ViewTransitionStatic) !== NoFlags) {
    let child = placement.child;
    for (; child !== null; )
      commitEnterViewTransitions(child, gesture), child = child.sibling;
  } else
    commitAppearingPairViewTransitions(placement);
}
function commitDeletedPairViewTransitions(deletion) {
  if (appearingViewTransitions === null || appearingViewTransitions.size === 0)
    return;
  let pairs = appearingViewTransitions;
  if ((deletion.subtreeFlags & ViewTransitionNamedStatic) === NoFlags)
    return;
  let child = deletion.child;
  for (; child !== null; ) {
    if (!(child.tag === 22 && child.memoizedState !== null)) {
      if (child.tag === 30 && (child.flags & ViewTransitionNamedStatic) !== NoFlags) {
        let props = child.memoizedProps, name = props.name;
        if (name != null && name !== "auto") {
          let pair = pairs.get(name);
          if (pair !== void 0) {
            let className = getViewTransitionClassName(
              props.default,
              props.share
            );
            if (className !== "none")
              if (!applyViewTransitionToHostInstances(
                child,
                name,
                className,
                null,
                !1
              ))
                restoreViewTransitionOnHostInstances(child.child, !1);
              else {
                let oldInstance = child.stateNode, newInstance = pair;
                newInstance.paired = oldInstance, oldInstance.paired = newInstance, scheduleViewTransitionEvent(child, props.onShare);
              }
            if (pairs.delete(name), pairs.size === 0)
              break;
          }
        }
      }
      commitDeletedPairViewTransitions(child);
    }
    child = child.sibling;
  }
}
function commitExitViewTransitions(deletion) {
  if (deletion.tag === 30) {
    let props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = appearingViewTransitions !== null ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(
      props.default,
      pair !== void 0 ? props.share : props.exit
    );
    if (className !== "none")
      if (!applyViewTransitionToHostInstances(
        deletion,
        name,
        className,
        null,
        !1
      ))
        restoreViewTransitionOnHostInstances(deletion.child, !1);
      else if (pair !== void 0) {
        let oldInstance = deletion.stateNode, newInstance = pair;
        newInstance.paired = oldInstance, oldInstance.paired = newInstance, appearingViewTransitions.delete(name), scheduleViewTransitionEvent(deletion, props.onShare);
      } else
        scheduleViewTransitionEvent(deletion, props.onExit), !1;
    appearingViewTransitions !== null && commitDeletedPairViewTransitions(deletion);
  } else if ((deletion.subtreeFlags & ViewTransitionStatic) !== NoFlags) {
    let child = deletion.child;
    for (; child !== null; )
      commitExitViewTransitions(child), child = child.sibling;
  } else
    appearingViewTransitions !== null && commitDeletedPairViewTransitions(deletion);
}
function commitBeforeUpdateViewTransition(current3, finishedWork) {
  let oldProps = current3.memoizedProps, oldName = getViewTransitionName(oldProps, current3.stateNode), newProps = finishedWork.memoizedProps, className = getViewTransitionClassName(
    newProps.default,
    newProps.update
  );
  className !== "none" && applyViewTransitionToHostInstances(
    current3,
    oldName,
    className,
    current3.memoizedState = [],
    !0
  );
}
function commitNestedViewTransitions(changedParent) {
  let child = changedParent.child;
  for (; child !== null; ) {
    if (child.tag === 30) {
      let props = child.memoizedProps, name = getViewTransitionName(props, child.stateNode), className = getViewTransitionClassName(
        props.default,
        props.update
      );
      child.flags &= ~Update, className !== "none" && applyViewTransitionToHostInstances(
        child,
        name,
        className,
        child.memoizedState = [],
        !1
      );
    } else (child.subtreeFlags & ViewTransitionStatic) !== NoFlags && commitNestedViewTransitions(child);
    child = child.sibling;
  }
}
function restorePairedViewTransitions(parent) {
  if ((parent.subtreeFlags & ViewTransitionNamedStatic) === NoFlags)
    return;
  let child = parent.child;
  for (; child !== null; ) {
    if (!(child.tag === 22 && child.memoizedState !== null)) {
      if (child.tag === 30 && (child.flags & ViewTransitionNamedStatic) !== NoFlags) {
        let instance = child.stateNode;
        instance.paired !== null && (instance.paired = null, restoreViewTransitionOnHostInstances(child.child, !1));
      }
      restorePairedViewTransitions(child);
    }
    child = child.sibling;
  }
}
function restoreEnterOrExitViewTransitions(fiber) {
  if (fiber.tag === 30) {
    let instance = fiber.stateNode;
    instance.paired = null, restoreViewTransitionOnHostInstances(fiber.child, !1), !1, restorePairedViewTransitions(fiber);
  } else if ((fiber.subtreeFlags & ViewTransitionStatic) !== NoFlags) {
    let child = fiber.child;
    for (; child !== null; )
      restoreEnterOrExitViewTransitions(child), child = child.sibling;
  } else
    restorePairedViewTransitions(fiber);
}
function restoreUpdateViewTransition(current3, finishedWork) {
  restoreViewTransitionOnHostInstances(current3.child, !0), restoreViewTransitionOnHostInstances(finishedWork.child, !0);
}
function restoreUpdateViewTransitionForGesture(current3, finishedWork) {
  restoreViewTransitionOnHostInstances(current3.child, !0);
}
function restoreNestedViewTransitions(changedParent) {
  let child = changedParent.child;
  for (; child !== null; )
    child.tag === 30 ? restoreViewTransitionOnHostInstances(child.child, !1) : (child.subtreeFlags & ViewTransitionStatic) !== NoFlags && restoreNestedViewTransitions(child), child = child.sibling;
}
function measureViewTransitionHostInstances(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
  return viewTransitionHostInstanceIdx = 0, measureViewTransitionHostInstancesRecursive(
    parentViewTransition,
    child,
    newName,
    oldName,
    className,
    previousMeasurements,
    stopAtNestedViewTransitions
  );
}
function measureViewTransitionHostInstancesRecursive(parentViewTransition, child, newName, oldName, className, previousMeasurements, stopAtNestedViewTransitions) {
  if (!supportsMutation)
    if (!1) {
      for (; child !== null; ) {
        if (child.tag === 5) {
          let instance = child.stateNode;
          (previousMeasurements == null || viewTransitionHostInstanceIdx >= previousMeasurements.length) && (parentViewTransition.flags |= AffectedParentLayout), (parentViewTransition.flags & Update) !== NoFlags && applyViewTransitionName(
            instance,
            viewTransitionHostInstanceIdx === 0 ? newName : newName + "_" + viewTransitionHostInstanceIdx,
            className
          ), viewTransitionHostInstanceIdx++;
        } else child.tag === 22 && child.memoizedState !== null || (child.tag === 30 && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & AffectedParentLayout : measureViewTransitionHostInstancesRecursive(
          parentViewTransition,
          child.child,
          newName,
          oldName,
          className,
          previousMeasurements,
          stopAtNestedViewTransitions
        ));
        child = child.sibling;
      }
      return !0;
    } else
      return !1;
  let inViewport = !1;
  for (; child !== null; ) {
    if (child.tag === 5) {
      let instance = child.stateNode;
      if (previousMeasurements !== null && viewTransitionHostInstanceIdx < previousMeasurements.length) {
        let previousMeasurement = previousMeasurements[viewTransitionHostInstanceIdx], nextMeasurement = measureInstance(instance);
        (wasInstanceInViewport(previousMeasurement) || wasInstanceInViewport(nextMeasurement)) && (inViewport = !0), (parentViewTransition.flags & Update) === NoFlags && hasInstanceChanged(previousMeasurement, nextMeasurement) && (parentViewTransition.flags |= Update), hasInstanceAffectedParent(previousMeasurement, nextMeasurement) && (parentViewTransition.flags |= AffectedParentLayout);
      } else
        parentViewTransition.flags |= AffectedParentLayout;
      (parentViewTransition.flags & Update) !== NoFlags && applyViewTransitionName(
        instance,
        viewTransitionHostInstanceIdx === 0 ? newName : (
          // If we have multiple Host Instances below, we add a suffix to the name to give
          // each one a unique name.
          newName + "_" + viewTransitionHostInstanceIdx
        ),
        className
      ), (!inViewport || (parentViewTransition.flags & Update) === NoFlags) && (viewTransitionCancelableChildren === null && (viewTransitionCancelableChildren = []), viewTransitionCancelableChildren.push(
        instance,
        viewTransitionHostInstanceIdx === 0 ? oldName : (
          // If we have multiple Host Instances below, we add a suffix to the name to give
          // each one a unique name.
          oldName + "_" + viewTransitionHostInstanceIdx
        ),
        child.memoizedProps
      )), viewTransitionHostInstanceIdx++;
    } else child.tag === 22 && child.memoizedState !== null || (child.tag === 30 && stopAtNestedViewTransitions ? parentViewTransition.flags |= child.flags & AffectedParentLayout : measureViewTransitionHostInstancesRecursive(
      parentViewTransition,
      child.child,
      newName,
      oldName,
      className,
      previousMeasurements,
      stopAtNestedViewTransitions
    ) && (inViewport = !0));
    child = child.sibling;
  }
  return inViewport;
}
function measureUpdateViewTransition(current3, finishedWork, gesture) {
  let oldFiber = gesture ? finishedWork : current3, newFiber = gesture ? current3 : finishedWork, props = newFiber.memoizedProps, state = newFiber.stateNode, newName = getViewTransitionName(props, state), oldName = getViewTransitionName(oldFiber.memoizedProps, state), className = getViewTransitionClassName(
    props.default,
    props.update
  );
  if (className === "none")
    return !1;
  let previousMeasurements;
  if (gesture) {
    let clones = state.clones;
    clones === null ? previousMeasurements = null : previousMeasurements = clones.map(measureClonedInstance);
  } else
    previousMeasurements = oldFiber.memoizedState, oldFiber.memoizedState = null;
  let inViewport = measureViewTransitionHostInstances(
    finishedWork,
    // This is always finishedWork since it's used to assign flags.
    newFiber.child,
    // This either current or finishedWork depending on if was a gesture.
    newName,
    oldName,
    className,
    previousMeasurements,
    !0
  ), previousCount = previousMeasurements === null ? 0 : previousMeasurements.length;
  return viewTransitionHostInstanceIdx !== previousCount && (finishedWork.flags |= AffectedParentLayout), inViewport;
}
function measureNestedViewTransitions(changedParent, gesture) {
  let child = changedParent.child;
  for (; child !== null; ) {
    if (child.tag === 30) {
      let props = child.memoizedProps, state = child.stateNode, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
        props.default,
        props.update
      ), previousMeasurements;
      if (gesture) {
        let clones = state.clones;
        clones === null ? previousMeasurements = null : previousMeasurements = clones.map(measureClonedInstance);
      } else
        previousMeasurements = child.memoizedState, child.memoizedState = null;
      let inViewport = measureViewTransitionHostInstances(
        child,
        child.child,
        name,
        name,
        // Since this is unchanged, new and old name is the same.
        className,
        previousMeasurements,
        !1
      );
      (child.flags & Update) === NoFlags || !inViewport || (gesture ? scheduleGestureTransitionEvent(child, props.onGestureUpdate) : scheduleViewTransitionEvent(child, props.onUpdate));
    } else (child.subtreeFlags & ViewTransitionStatic) !== NoFlags && measureNestedViewTransitions(child, gesture);
    child = child.sibling;
  }
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberCommitWork.js
var NoLayoutEffectTraversalFlags = (
  /*        */
  0
), IncludeWorkInProgressEffects = (
  /*       */
  1
), IncludeHostSingletons = (
  /*              */
  2
), offscreenSubtreeIsHidden = !1, offscreenSubtreeWasHidden = !1, offscreenDirectParentIsHidden = !1, needsFormReset = !1, PossiblyWeakSet = typeof WeakSet == "function" ? WeakSet : Set, nextEffect = null, inProgressLanes = null, inProgressRoot = null, focusedInstanceHandle = null, shouldFireAfterActiveInstanceBlur = !1, viewTransitionContextChanged = !1, inUpdateViewTransition = !1, rootViewTransitionAffected = !1, rootViewTransitionNameCanceled = !1;
function isHydratingParent(current3, finishedWork) {
  if (finishedWork.tag === 31) {
    let prevState = current3.memoizedState, nextState = finishedWork.memoizedState;
    return prevState !== null && nextState === null;
  } else if (finishedWork.tag === 13) {
    let prevState = current3.memoizedState, nextState = finishedWork.memoizedState;
    return prevState !== null && prevState.dehydrated !== null && (nextState === null || nextState.dehydrated === null);
  } else return finishedWork.tag === 3 ? current3.memoizedState.isDehydrated && (finishedWork.flags & ForceClientRender) === NoFlags : !1;
}
function commitBeforeMutationEffects(root2, firstChild, committedLanes) {
  focusedInstanceHandle = prepareForCommit(root2.containerInfo), shouldFireAfterActiveInstanceBlur = !1;
  let isViewTransitionEligible = includesOnlyViewTransitionEligibleLanes(committedLanes);
  nextEffect = firstChild, commitBeforeMutationEffects_begin(isViewTransitionEligible), focusedInstanceHandle = null, resetAppearingViewTransitions();
}
function commitBeforeMutationEffects_begin(isViewTransitionEligible) {
  let subtreeMask = isViewTransitionEligible ? BeforeAndAfterMutationTransitionMask : BeforeMutationMask;
  for (; nextEffect !== null; ) {
    let fiber = nextEffect;
    if (isViewTransitionEligible) {
      let deletions = fiber.deletions;
      if (deletions !== null)
        for (let i = 0; i < deletions.length; i++) {
          let deletion = deletions[i];
          commitBeforeMutationEffectsDeletion(
            deletion,
            isViewTransitionEligible
          );
        }
    }
    if (fiber.alternate === null && (fiber.flags & Placement) !== NoFlags) {
      isViewTransitionEligible && trackEnterViewTransitions(fiber), commitBeforeMutationEffects_complete(isViewTransitionEligible);
      continue;
    }
    if (fiber.tag === 22 && !0) {
      let current3 = fiber.alternate;
      if (fiber.memoizedState !== null) {
        current3 !== null && current3.memoizedState === null && isViewTransitionEligible && commitExitViewTransitions(current3), commitBeforeMutationEffects_complete(isViewTransitionEligible);
        continue;
      } else if (current3 !== null && current3.memoizedState !== null) {
        isViewTransitionEligible && trackEnterViewTransitions(fiber), commitBeforeMutationEffects_complete(isViewTransitionEligible);
        continue;
      }
    }
    let child = fiber.child;
    (fiber.subtreeFlags & subtreeMask) !== NoFlags && child !== null ? (child.return = fiber, nextEffect = child) : (isViewTransitionEligible && commitNestedViewTransitions(fiber), commitBeforeMutationEffects_complete(isViewTransitionEligible));
  }
}
function commitBeforeMutationEffects_complete(isViewTransitionEligible) {
  for (; nextEffect !== null; ) {
    let fiber = nextEffect;
    commitBeforeMutationEffectsOnFiber(fiber, isViewTransitionEligible);
    let sibling = fiber.sibling;
    if (sibling !== null) {
      sibling.return = fiber.return, nextEffect = sibling;
      return;
    }
    nextEffect = fiber.return;
  }
}
function commitBeforeMutationEffectsOnFiber(finishedWork, isViewTransitionEligible) {
  let current3 = finishedWork.alternate, flags = finishedWork.flags;
  switch (!1, finishedWork.tag) {
    case 0:
    case 11:
    case 15: {
      if (!!0 && (flags & Update) !== NoFlags) {
        let updateQueue = finishedWork.updateQueue, eventPayloads = updateQueue !== null ? updateQueue.events : null;
        if (eventPayloads !== null)
          for (let ii = 0; ii < eventPayloads.length; ii++) {
            let { ref, nextImpl } = eventPayloads[ii];
            ref.impl = nextImpl;
          }
      }
      break;
    }
    case 1: {
      (flags & Snapshot) !== NoFlags && current3 !== null && commitClassSnapshot(finishedWork, current3);
      break;
    }
    case 3: {
      if ((flags & Snapshot) !== NoFlags && supportsMutation) {
        let root2 = finishedWork.stateNode;
        clearContainer(root2.containerInfo);
      }
      break;
    }
    case 5:
    case 26:
    case 27:
    case 6:
    case 4:
    case 17:
      break;
    case 30:
      if (!0) {
        isViewTransitionEligible && (current3 === null || commitBeforeUpdateViewTransition(current3, finishedWork));
        break;
      }
    // Fallthrough
    default:
      if ((flags & Snapshot) !== NoFlags)
        throw new Error(
          "This unit of work tag should not have side-effects. This error is likely caused by a bug in React. Please file an issue."
        );
  }
}
function commitBeforeMutationEffectsDeletion(deletion, isViewTransitionEligible) {
  !1, isViewTransitionEligible && commitExitViewTransitions(deletion);
}
function commitLayoutEffectOnFiber(finishedRoot, current3, finishedWork, committedLanes) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate(), flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15: {
      recursivelyTraverseLayoutEffects(
        finishedRoot,
        finishedWork,
        committedLanes
      ), flags & Update && commitHookLayoutEffects(finishedWork, 5);
      break;
    }
    case 1: {
      recursivelyTraverseLayoutEffects(
        finishedRoot,
        finishedWork,
        committedLanes
      ), flags & Update && commitClassLayoutLifecycles(finishedWork, current3), flags & Callback && commitClassCallbacks(finishedWork), flags & Ref && safelyAttachRef(finishedWork, finishedWork.return);
      break;
    }
    case 3: {
      let prevProfilerEffectDuration = pushNestedEffectDurations();
      recursivelyTraverseLayoutEffects(
        finishedRoot,
        finishedWork,
        committedLanes
      ), flags & Callback && commitRootCallbacks(finishedWork), !1;
      break;
    }
    case 27:
      supportsSingletons && current3 === null && flags & Update && commitHostSingletonAcquisition(finishedWork);
    case 26:
    case 5: {
      recursivelyTraverseLayoutEffects(
        finishedRoot,
        finishedWork,
        committedLanes
      ), current3 === null && (flags & Update ? commitHostMount(finishedWork) : flags & Hydrate && commitHostHydratedInstance(finishedWork)), flags & Ref && safelyAttachRef(finishedWork, finishedWork.return);
      break;
    }
    case 12: {
      if (flags & Update) {
        let prevProfilerEffectDuration = pushNestedEffectDurations();
        recursivelyTraverseLayoutEffects(
          finishedRoot,
          finishedWork,
          committedLanes
        );
        let profilerInstance = finishedWork.stateNode;
        !1, commitProfilerUpdate(
          finishedWork,
          current3,
          commitStartTime,
          profilerInstance.effectDuration
        );
      } else
        recursivelyTraverseLayoutEffects(
          finishedRoot,
          finishedWork,
          committedLanes
        );
      break;
    }
    case 31: {
      recursivelyTraverseLayoutEffects(
        finishedRoot,
        finishedWork,
        committedLanes
      ), flags & Update && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
      break;
    }
    case 13: {
      if (recursivelyTraverseLayoutEffects(
        finishedRoot,
        finishedWork,
        committedLanes
      ), flags & Update && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork), flags & Callback) {
        let finishedState = finishedWork.memoizedState;
        if (finishedState !== null) {
          let dehydrated = finishedState.dehydrated;
          if (dehydrated !== null) {
            let retry = retryDehydratedSuspenseBoundary.bind(
              null,
              finishedWork
            );
            registerSuspenseInstanceRetry(dehydrated, retry);
          }
        }
      }
      break;
    }
    case 22: {
      if (!0) {
        let newOffscreenSubtreeIsHidden = finishedWork.memoizedState !== null || offscreenSubtreeIsHidden;
        if (!newOffscreenSubtreeIsHidden) {
          let newOffscreenSubtreeWasHidden = current3 !== null && current3.memoizedState !== null || offscreenSubtreeWasHidden, prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
          if (offscreenSubtreeIsHidden = newOffscreenSubtreeIsHidden, offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden, offscreenSubtreeWasHidden && !prevOffscreenSubtreeWasHidden) {
            let layoutEffectTraversalFlags;
            supportsSingletons ? layoutEffectTraversalFlags = IncludeHostSingletons : layoutEffectTraversalFlags = NoLayoutEffectTraversalFlags, (finishedWork.subtreeFlags & LayoutMask) !== NoFlags && (layoutEffectTraversalFlags |= IncludeWorkInProgressEffects), recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              layoutEffectTraversalFlags
            ), !1;
          } else
            recursivelyTraverseLayoutEffects(
              finishedRoot,
              finishedWork,
              committedLanes
            );
          offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden, offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
        }
      } else
        recursivelyTraverseLayoutEffects(
          finishedRoot,
          finishedWork,
          committedLanes
        );
      break;
    }
    case 30: {
      if (!0) {
        recursivelyTraverseLayoutEffects(
          finishedRoot,
          finishedWork,
          committedLanes
        ), flags & Ref && safelyAttachRef(finishedWork, finishedWork.return);
        break;
      }
      break;
    }
    case 7:
      flags & Ref && safelyAttachRef(finishedWork, finishedWork.return);
    // Fallthrough
    default: {
      recursivelyTraverseLayoutEffects(
        finishedRoot,
        finishedWork,
        committedLanes
      );
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectErrors(prevEffectErrors), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate);
}
function abortRootTransitions(root2, abort, deletedTransitions, deletedOffscreenInstance, isInDeletedTree) {
  if (!1) {
    let rootTransitions = root2.incompleteTransitions;
    deletedTransitions.forEach((transition) => {
      if (rootTransitions.has(transition)) {
        let transitionInstance = rootTransitions.get(
          transition
        );
        transitionInstance.aborts === null && (transitionInstance.aborts = []), transitionInstance.aborts.push(abort), deletedOffscreenInstance !== null && transitionInstance.pendingBoundaries !== null && transitionInstance.pendingBoundaries.has(deletedOffscreenInstance) && transitionInstance.pendingBoundaries.delete(
          deletedOffscreenInstance
        );
      }
    });
  }
}
function abortTracingMarkerTransitions(abortedFiber, abort, deletedTransitions, deletedOffscreenInstance, isInDeletedTree) {
  if (!1) {
    let markerInstance = abortedFiber.stateNode, markerTransitions = markerInstance.transitions, pendingBoundaries = markerInstance.pendingBoundaries;
    markerTransitions !== null && deletedTransitions.forEach((transition) => {
      // $FlowFixMe[invalid-compare]
      abortedFiber !== null && markerTransitions.has(transition) && (markerInstance.aborts === null || !markerInstance.aborts.includes(abort)) && markerInstance.transitions !== null && (markerInstance.aborts === null ? (markerInstance.aborts = [abort], addMarkerIncompleteCallbackToPendingTransition(
        abortedFiber.memoizedProps.name,
        markerInstance.transitions,
        markerInstance.aborts
      )) : markerInstance.aborts.push(abort), deletedOffscreenInstance !== null && !isInDeletedTree && pendingBoundaries !== null && pendingBoundaries.has(deletedOffscreenInstance) && (pendingBoundaries.delete(deletedOffscreenInstance), addMarkerProgressCallbackToPendingTransition(
        abortedFiber.memoizedProps.name,
        deletedTransitions,
        pendingBoundaries
      )));
    });
  }
}
function abortParentMarkerTransitionsForDeletedFiber(abortedFiber, abort, deletedTransitions, deletedOffscreenInstance, isInDeletedTree) {
  if (!1) {
    let fiber = abortedFiber;
    for (; fiber !== null; ) {
      switch (fiber.tag) {
        case 25:
          abortTracingMarkerTransitions(
            fiber,
            abort,
            deletedTransitions,
            deletedOffscreenInstance,
            isInDeletedTree
          );
          break;
        case 3:
          let root2 = fiber.stateNode;
          abortRootTransitions(
            root2,
            abort,
            deletedTransitions,
            deletedOffscreenInstance,
            isInDeletedTree
          );
          break;
        default:
          break;
      }
      fiber = fiber.return;
    }
  }
}
function commitTransitionProgress(offscreenFiber) {
  if (!1) {
    let offscreenInstance = offscreenFiber.stateNode, prevState = null, previousFiber = offscreenFiber.alternate;
    previousFiber !== null && previousFiber.memoizedState !== null && (prevState = previousFiber.memoizedState);
    let nextState = offscreenFiber.memoizedState, wasHidden = prevState !== null, isHidden = nextState !== null, pendingMarkers = offscreenInstance._pendingMarkers, name = null, parent = offscreenFiber.return;
    parent !== null && parent.tag === 13 && parent.memoizedProps.name && (name = parent.memoizedProps.name), !wasHidden && isHidden ? pendingMarkers !== null && pendingMarkers.forEach((markerInstance) => {
      let pendingBoundaries = markerInstance.pendingBoundaries, transitions = markerInstance.transitions, markerName = markerInstance.name;
      pendingBoundaries !== null && !pendingBoundaries.has(offscreenInstance) && (pendingBoundaries.set(offscreenInstance, {
        name
      }), transitions !== null && (markerInstance.tag === TransitionTracingMarker && markerName !== null ? addMarkerProgressCallbackToPendingTransition(
        markerName,
        transitions,
        pendingBoundaries
      ) : markerInstance.tag === TransitionRoot && transitions.forEach((transition) => {
        addTransitionProgressCallbackToPendingTransition(
          transition,
          pendingBoundaries
        );
      })));
    }) : wasHidden && !isHidden && pendingMarkers !== null && pendingMarkers.forEach((markerInstance) => {
      let pendingBoundaries = markerInstance.pendingBoundaries, transitions = markerInstance.transitions, markerName = markerInstance.name;
      pendingBoundaries !== null && pendingBoundaries.has(offscreenInstance) && (pendingBoundaries.delete(offscreenInstance), transitions !== null && (markerInstance.tag === TransitionTracingMarker && markerName !== null ? (addMarkerProgressCallbackToPendingTransition(
        markerName,
        transitions,
        pendingBoundaries
      ), pendingBoundaries.size === 0 && (markerInstance.aborts === null && addMarkerCompleteCallbackToPendingTransition(
        markerName,
        transitions
      ), markerInstance.transitions = null, markerInstance.pendingBoundaries = null, markerInstance.aborts = null)) : markerInstance.tag === TransitionRoot && transitions.forEach((transition) => {
        addTransitionProgressCallbackToPendingTransition(
          transition,
          pendingBoundaries
        );
      })));
    });
  }
}
function hideOrUnhideAllChildren(parentFiber, isHidden) {
  if (!supportsMutation)
    return;
  let child = parentFiber.child;
  for (; child !== null; )
    hideOrUnhideAllChildrenOnFiber(child, isHidden), child = child.sibling;
}
function hideOrUnhideAllChildrenOnFiber(fiber, isHidden) {
  if (supportsMutation)
    switch (fiber.tag) {
      case 5:
      case 26: {
        commitShowHideHostInstance(fiber, isHidden), hideOrUnhideNearestPortals(fiber, isHidden);
        return;
      }
      case 6: {
        commitShowHideHostTextInstance(fiber, isHidden);
        return;
      }
      case 18: {
        commitShowHideSuspenseBoundary(fiber, isHidden);
        return;
      }
      case 22:
      case 23: {
        fiber.memoizedState !== null || hideOrUnhideAllChildren(fiber, isHidden);
        return;
      }
      default: {
        hideOrUnhideAllChildren(fiber, isHidden);
        return;
      }
    }
}
function hideOrUnhideNearestPortals(parentFiber, isHidden) {
  if (supportsMutation && parentFiber.subtreeFlags & PortalStatic) {
    let child = parentFiber.child;
    for (; child !== null; )
      hideOrUnhideNearestPortalsOnFiber(child, isHidden), child = child.sibling;
  }
}
function hideOrUnhideNearestPortalsOnFiber(fiber, isHidden) {
  if (supportsMutation)
    switch (fiber.tag) {
      case 4: {
        hideOrUnhideAllChildrenOnFiber(fiber, isHidden);
        return;
      }
      case 22: {
        fiber.memoizedState !== null || hideOrUnhideNearestPortals(fiber, isHidden);
        return;
      }
      default: {
        hideOrUnhideNearestPortals(fiber, isHidden);
        return;
      }
    }
}
function detachFiberMutation(fiber) {
  let alternate = fiber.alternate;
  alternate !== null && (alternate.return = null), fiber.return = null;
}
function detachFiberAfterEffects(fiber) {
  let alternate = fiber.alternate;
  if (alternate !== null && (fiber.alternate = null, detachFiberAfterEffects(alternate)), fiber.child = null, fiber.deletions = null, fiber.sibling = null, fiber.tag === 5) {
    let hostInstance = fiber.stateNode;
    hostInstance !== null && detachDeletedInstance(hostInstance);
  }
  fiber.stateNode = null, fiber.return = null, fiber.dependencies = null, fiber.memoizedProps = null, fiber.memoizedState = null, fiber.pendingProps = null, fiber.stateNode = null, fiber.updateQueue = null;
}
var hostParent = null, hostParentIsContainer = !1;
function commitDeletionEffects(root2, returnFiber, deletedFiber) {
  let prevEffectStart = pushComponentEffectStart();
  if (supportsMutation) {
    let parent = returnFiber;
    findParent: for (; parent !== null; ) {
      switch (parent.tag) {
        case 27:
          if (supportsSingletons) {
            if (isSingletonScope(parent.type)) {
              hostParent = parent.stateNode, hostParentIsContainer = !1;
              break findParent;
            }
            break;
          }
        case 5: {
          hostParent = parent.stateNode, hostParentIsContainer = !1;
          break findParent;
        }
        case 3:
        case 4: {
          hostParent = parent.stateNode.containerInfo, hostParentIsContainer = !0;
          break findParent;
        }
      }
      parent = parent.return;
    }
    if (hostParent === null)
      throw new Error(
        "Expected to find a host parent. This error is likely caused by a bug in React. Please file an issue."
      );
    commitDeletionEffectsOnFiber(root2, returnFiber, deletedFiber), hostParent = null, hostParentIsContainer = !1;
  } else
    commitDeletionEffectsOnFiber(root2, returnFiber, deletedFiber);
  !1, popComponentEffectStart(prevEffectStart), detachFiberMutation(deletedFiber);
}
function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
  let child = parent.child;
  for (; child !== null; )
    commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, child), child = child.sibling;
}
function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
  onCommitUnmount(deletedFiber);
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate();
  switch (deletedFiber.tag) {
    case 26:
      if (supportsResources) {
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        ), deletedFiber.memoizedState ? releaseResource(deletedFiber.memoizedState) : deletedFiber.stateNode && (offscreenSubtreeWasHidden || unmountHoistable(deletedFiber.stateNode));
        break;
      }
    case 27:
      if (supportsSingletons) {
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
        let prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
        isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = !1), recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        ), commitHostSingletonRelease(deletedFiber), hostParent = prevHostParent, hostParentIsContainer = prevHostParentIsContainer;
        break;
      }
    case 5:
      offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), commitFragmentInstanceDeletionEffects(deletedFiber);
    case 6: {
      if (// HostComponent falls through into this case.
      deletedFiber.tag === 6 && commitFragmentInstanceDeletionEffects(deletedFiber), supportsMutation) {
        let prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
        hostParent = null, recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        ), hostParent = prevHostParent, hostParentIsContainer = prevHostParentIsContainer, hostParent !== null && (hostParentIsContainer ? commitHostRemoveChildFromContainer(
          deletedFiber,
          nearestMountedAncestor,
          hostParent,
          deletedFiber.stateNode
        ) : commitHostRemoveChild(
          deletedFiber,
          nearestMountedAncestor,
          hostParent,
          deletedFiber.stateNode
        ));
      } else
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
      break;
    }
    case 18: {
      if (!1) {
        let hydrationCallbacks = finishedRoot.hydrationCallbacks;
        if (hydrationCallbacks !== null)
          try {
            let onDeleted = hydrationCallbacks.onDeleted;
            onDeleted && onDeleted(
              deletedFiber.stateNode
            );
          } catch (error) {
            captureCommitPhaseError(
              deletedFiber,
              nearestMountedAncestor,
              error
            );
          }
      }
      supportsMutation && hostParent !== null && (hostParentIsContainer ? clearSuspenseBoundaryFromContainer(
        hostParent,
        deletedFiber.stateNode
      ) : clearSuspenseBoundary(
        hostParent,
        deletedFiber.stateNode
      ));
      break;
    }
    case 4: {
      if (supportsMutation) {
        let prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
        hostParent = deletedFiber.stateNode.containerInfo, hostParentIsContainer = !0, recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        ), hostParent = prevHostParent, hostParentIsContainer = prevHostParentIsContainer;
      } else
        supportsPersistence && commitHostPortalContainerChildren(
          deletedFiber.stateNode,
          deletedFiber,
          createContainerChildSet()
        ), recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
      break;
    }
    case 0:
    case 11:
    case 14:
    case 15: {
      commitHookEffectListUnmount(
        2,
        deletedFiber,
        nearestMountedAncestor
      ), offscreenSubtreeWasHidden || commitHookLayoutUnmountEffects(
        deletedFiber,
        nearestMountedAncestor,
        4
      ), recursivelyTraverseDeletionEffects(
        finishedRoot,
        nearestMountedAncestor,
        deletedFiber
      );
      break;
    }
    case 1: {
      if (!offscreenSubtreeWasHidden) {
        safelyDetachRef(deletedFiber, nearestMountedAncestor);
        let instance = deletedFiber.stateNode;
        typeof instance.componentWillUnmount == "function" && safelyCallComponentWillUnmount(
          deletedFiber,
          nearestMountedAncestor,
          instance
        );
      }
      recursivelyTraverseDeletionEffects(
        finishedRoot,
        nearestMountedAncestor,
        deletedFiber
      );
      break;
    }
    case 21: {
      !1, recursivelyTraverseDeletionEffects(
        finishedRoot,
        nearestMountedAncestor,
        deletedFiber
      );
      break;
    }
    case 22: {
      if (!0) {
        let prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
        offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || deletedFiber.memoizedState !== null, recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        ), offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
      } else
        recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
      break;
    }
    case 30:
      if (!0) {
        safelyDetachRef(deletedFiber, nearestMountedAncestor), recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      }
    case 7:
      if (!0) {
        offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), recursivelyTraverseDeletionEffects(
          finishedRoot,
          nearestMountedAncestor,
          deletedFiber
        );
        break;
      }
    default: {
      recursivelyTraverseDeletionEffects(
        finishedRoot,
        nearestMountedAncestor,
        deletedFiber
      );
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectErrors(prevEffectErrors), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate);
}
function commitSuspenseCallback(finishedWork) {
  let newState = finishedWork.memoizedState;
  if (!1) {
    let suspenseCallback = finishedWork.memoizedProps.suspenseCallback;
    if (typeof suspenseCallback == "function") {
      let retryQueue = finishedWork.updateQueue;
      retryQueue !== null && suspenseCallback(new Set(retryQueue));
    }
  }
}
function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
  if (!supportsHydration)
    return;
  if (finishedWork.memoizedState === null) {
    let current3 = finishedWork.alternate;
    if (current3 !== null) {
      let prevState = current3.memoizedState;
      if (prevState !== null) {
        let activityInstance = prevState.dehydrated;
        if (commitHostHydratedActivity(activityInstance, finishedWork), !1)
          try {
            let hydrationCallbacks = finishedRoot.hydrationCallbacks;
            if (hydrationCallbacks !== null) {
              let onHydrated = hydrationCallbacks.onHydrated;
              onHydrated && onHydrated(activityInstance);
            }
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
      }
    }
  }
}
function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
  if (!supportsHydration)
    return;
  if (finishedWork.memoizedState === null) {
    let current3 = finishedWork.alternate;
    if (current3 !== null) {
      let prevState = current3.memoizedState;
      if (prevState !== null) {
        let suspenseInstance = prevState.dehydrated;
        if (suspenseInstance !== null && (commitHostHydratedSuspense(suspenseInstance, finishedWork), !1))
          try {
            let hydrationCallbacks = finishedRoot.hydrationCallbacks;
            if (hydrationCallbacks !== null) {
              let onHydrated = hydrationCallbacks.onHydrated;
              onHydrated && onHydrated(suspenseInstance);
            }
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
      }
    }
  }
}
function getRetryCache(finishedWork) {
  switch (finishedWork.tag) {
    case 31:
    case 13:
    case 19: {
      let retryCache = finishedWork.stateNode;
      return retryCache === null && (retryCache = finishedWork.stateNode = new PossiblyWeakSet()), retryCache;
    }
    case 22: {
      let instance = finishedWork.stateNode, retryCache = instance._retryCache;
      return retryCache === null && (retryCache = instance._retryCache = new PossiblyWeakSet()), retryCache;
    }
    default:
      throw new Error(
        `Unexpected Suspense handler tag (${finishedWork.tag}). This is a bug in React.`
      );
  }
}
function attachSuspenseRetryListeners(finishedWork, wakeables) {
  let retryCache = getRetryCache(finishedWork);
  wakeables.forEach((wakeable) => {
    if (!retryCache.has(wakeable)) {
      if (retryCache.add(wakeable), !1)
        if (inProgressLanes !== null && inProgressRoot !== null)
          restorePendingUpdaters(inProgressRoot, inProgressLanes);
        else
          throw Error(
            "Expected finished root and lanes to be set. This is a bug in React."
          );
      let retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
      wakeable.then(retry, retry);
    }
  });
}
function isSuspenseBoundaryBeingHidden(current3, finishedWork) {
  if (current3 !== null) {
    let oldState = current3.memoizedState;
    if (oldState === null || oldState.dehydrated !== null) {
      let newState = finishedWork.memoizedState;
      return newState !== null && newState.dehydrated === null;
    }
  }
  return !1;
}
function commitMutationEffects(root2, finishedWork, committedLanes) {
  inProgressLanes = committedLanes, inProgressRoot = root2, rootViewTransitionAffected = !1, inUpdateViewTransition = !1, resetComponentEffectTimers(), commitMutationEffectsOnFiber(finishedWork, root2, committedLanes), inProgressLanes = null, inProgressRoot = null;
}
function recursivelyTraverseMutationEffects(root2, parentFiber, lanes) {
  let deletions = parentFiber.deletions;
  if (deletions !== null)
    for (let i = 0; i < deletions.length; i++) {
      let childToDelete = deletions[i];
      commitDeletionEffects(root2, parentFiber, childToDelete);
    }
  if (parentFiber.subtreeFlags & (MutationMask | Cloned)) {
    let child = parentFiber.child;
    for (; child !== null; )
      commitMutationEffectsOnFiber(child, root2, lanes), child = child.sibling;
  }
}
var currentHoistableRoot = null;
function commitMutationEffectsOnFiber(finishedWork, root2, lanes) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate(), current3 = finishedWork.alternate, flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 14:
    case 15: {
      if (flags & Update) {
        let updateQueue = finishedWork.updateQueue, eventPayloads = updateQueue !== null ? updateQueue.events : null;
        if (eventPayloads !== null)
          for (let ii = 0; ii < eventPayloads.length; ii++) {
            let { ref, nextImpl } = eventPayloads[ii];
            ref.impl = nextImpl;
          }
      }
      recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), flags & Update && (commitHookEffectListUnmount(
        3,
        finishedWork,
        finishedWork.return
      ), commitHookEffectListMount(3, finishedWork), commitHookLayoutUnmountEffects(
        finishedWork,
        finishedWork.return,
        5
      ));
      break;
    }
    case 1: {
      if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), flags & Ref && !offscreenSubtreeWasHidden && current3 !== null && safelyDetachRef(current3, current3.return), flags & Callback && offscreenSubtreeIsHidden) {
        let updateQueue = finishedWork.updateQueue;
        updateQueue !== null && deferHiddenCallbacks(updateQueue);
      }
      break;
    }
    case 26:
      if (supportsResources) {
        let hoistableRoot = currentHoistableRoot;
        if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), flags & Ref && !offscreenSubtreeWasHidden && current3 !== null && safelyDetachRef(current3, current3.return), flags & Update) {
          let currentResource = current3 !== null ? current3.memoizedState : null, newResource = finishedWork.memoizedState;
          if (current3 === null)
            newResource === null ? finishedWork.stateNode === null ? offscreenSubtreeIsHidden ? finishedWork.stateNode = createHoistableInstance(
              finishedWork.type,
              finishedWork.memoizedProps,
              root2.containerInfo,
              finishedWork
            ) : finishedWork.stateNode = hydrateHoistable(
              hoistableRoot,
              finishedWork.type,
              finishedWork.memoizedProps,
              finishedWork
            ) : offscreenSubtreeIsHidden || mountHoistable(
              hoistableRoot,
              finishedWork.type,
              finishedWork.stateNode
            ) : finishedWork.stateNode = acquireResource(
              hoistableRoot,
              newResource,
              finishedWork.memoizedProps
            );
          else if (currentResource !== newResource) {
            if (currentResource === null) {
              let instance = current3.stateNode;
              instance !== null && !offscreenSubtreeWasHidden && unmountHoistable(instance);
            } else
              releaseResource(currentResource);
            newResource === null ? offscreenSubtreeIsHidden || mountHoistable(
              hoistableRoot,
              finishedWork.type,
              finishedWork.stateNode
            ) : acquireResource(
              hoistableRoot,
              newResource,
              finishedWork.memoizedProps
            );
          } else newResource === null && finishedWork.stateNode !== null && commitHostUpdate(
            finishedWork,
            finishedWork.memoizedProps,
            current3.memoizedProps
          );
        }
        break;
      }
    case 27:
      if (supportsSingletons) {
        if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), flags & Ref && !offscreenSubtreeWasHidden && current3 !== null && safelyDetachRef(current3, current3.return), current3 !== null && flags & Update) {
          let newProps = finishedWork.memoizedProps, oldProps = current3.memoizedProps;
          commitHostUpdate(finishedWork, newProps, oldProps);
        }
        break;
      }
    case 5: {
      let prevOffscreenDirectParentIsHidden = offscreenDirectParentIsHidden;
      if (offscreenDirectParentIsHidden = !1, recursivelyTraverseMutationEffects(root2, finishedWork, lanes), offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden, commitReconciliationEffects(finishedWork, lanes), flags & Ref && !offscreenSubtreeWasHidden && current3 !== null && safelyDetachRef(current3, current3.return), supportsMutation) {
        if (finishedWork.flags & ContentReset && commitHostResetTextContent(finishedWork), flags & Update && finishedWork.stateNode != null) {
          let newProps = finishedWork.memoizedProps, oldProps = current3 !== null ? current3.memoizedProps : newProps;
          commitHostUpdate(finishedWork, newProps, oldProps);
        }
        flags & FormReset && (needsFormReset = !0);
      } else
        supportsPersistence && finishedWork.alternate !== null && (finishedWork.alternate.stateNode = finishedWork.stateNode);
      break;
    }
    case 6: {
      if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), flags & Update && supportsMutation) {
        if (finishedWork.stateNode === null)
          throw new Error(
            "This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue."
          );
        let newText = finishedWork.memoizedProps, oldText = current3 !== null ? current3.memoizedProps : newText;
        commitHostTextUpdate(finishedWork, newText, oldText);
      }
      break;
    }
    case 3: {
      let prevProfilerEffectDuration = pushNestedEffectDurations();
      if (pushRootMutationContext(), supportsResources) {
        prepareToCommitHoistables();
        let previousHoistableRoot = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(root2.containerInfo), recursivelyTraverseMutationEffects(root2, finishedWork, lanes), currentHoistableRoot = previousHoistableRoot, commitReconciliationEffects(finishedWork, lanes);
      } else
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes);
      flags & Update && (supportsMutation && supportsHydration && current3 !== null && current3.memoizedState.isDehydrated && commitHostHydratedContainer(root2, finishedWork), supportsPersistence && commitHostRootContainerChildren(root2, finishedWork)), needsFormReset && (needsFormReset = !1, recursivelyResetForms(finishedWork)), !1, popMutationContext(!1), !1;
      break;
    }
    case 4: {
      let prevOffscreenDirectParentIsHidden = offscreenDirectParentIsHidden;
      offscreenDirectParentIsHidden = offscreenSubtreeIsHidden;
      let prevMutationContext = pushMutationContext();
      if (supportsResources) {
        let previousHoistableRoot = currentHoistableRoot;
        currentHoistableRoot = getHoistableRoot(
          finishedWork.stateNode.containerInfo
        ), recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), currentHoistableRoot = previousHoistableRoot;
      } else
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes);
      viewTransitionMutationContext && inUpdateViewTransition && (rootViewTransitionAffected = !0), popMutationContext(prevMutationContext), offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden, flags & Update && supportsPersistence && commitHostPortalContainerChildren(
        finishedWork.stateNode,
        finishedWork,
        finishedWork.stateNode.pendingChildren
      );
      break;
    }
    case 12: {
      let prevProfilerEffectDuration = pushNestedEffectDurations();
      if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), !1) {
        let profilerInstance = finishedWork.stateNode;
        profilerInstance.effectDuration += bubbleNestedEffectDurations(
          prevProfilerEffectDuration
        );
      }
      break;
    }
    case 31: {
      if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), flags & Update) {
        let retryQueue = finishedWork.updateQueue;
        retryQueue !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, retryQueue));
      }
      break;
    }
    case 13: {
      if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), finishedWork.child.flags & Visibility) {
        let isShowingFallback = finishedWork.memoizedState !== null, wasShowingFallback = current3 !== null && current3.memoizedState !== null;
        isShowingFallback !== wasShowingFallback && markCommitTimeOfFallback();
      }
      if (flags & Update) {
        try {
          commitSuspenseCallback(finishedWork);
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
        let retryQueue = finishedWork.updateQueue;
        retryQueue !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, retryQueue));
      }
      break;
    }
    case 22: {
      let isHidden = finishedWork.memoizedState !== null, wasHidden = current3 !== null && current3.memoizedState !== null;
      if (!0) {
        let prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden, prevOffscreenDirectParentIsHidden = offscreenDirectParentIsHidden;
        offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || isHidden, offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden || isHidden, offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || wasHidden, recursivelyTraverseMutationEffects(root2, finishedWork, lanes), offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden, offscreenDirectParentIsHidden = prevOffscreenDirectParentIsHidden, offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden, // If this was the root of the reappear.
        wasHidden && !isHidden && !prevOffscreenSubtreeIsHidden && !prevOffscreenSubtreeWasHidden && !1 && !1 && !0 && (finishedWork.mode & 2) !== 0 && componentEffectStartTime >= 0 && componentEffectEndTime >= 0 && componentEffectEndTime - componentEffectStartTime > 0.05 && logComponentReappeared(
          finishedWork,
          componentEffectStartTime,
          componentEffectEndTime
        );
      } else
        recursivelyTraverseMutationEffects(root2, finishedWork, lanes);
      if (commitReconciliationEffects(finishedWork, lanes), flags & Visibility) {
        let offscreenInstance = finishedWork.stateNode;
        if (isHidden ? offscreenInstance._visibility &= -2 : offscreenInstance._visibility |= 1, isHidden && current3 !== null && !wasHidden && !offscreenSubtreeIsHidden && !offscreenSubtreeWasHidden && !0) {
          let layoutEffectTraversalFlags;
          supportsSingletons ? layoutEffectTraversalFlags = IncludeHostSingletons : layoutEffectTraversalFlags = NoLayoutEffectTraversalFlags;
          let newOffscreenSubtreeIsHidden = (
            // $FlowFixMe[constant-condition]
            isHidden || offscreenSubtreeIsHidden
          ), newOffscreenSubtreeWasHidden = (
            // $FlowFixMe[constant-condition]
            wasHidden || offscreenSubtreeWasHidden
          ), prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
          offscreenSubtreeIsHidden = newOffscreenSubtreeIsHidden, offscreenSubtreeWasHidden = newOffscreenSubtreeWasHidden, recursivelyTraverseDisappearLayoutEffects(
            finishedWork,
            layoutEffectTraversalFlags
          ), !1, offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden, offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
        }
        supportsMutation && (isHidden || !offscreenDirectParentIsHidden) && hideOrUnhideAllChildren(finishedWork, isHidden);
      }
      if (flags & Update) {
        let offscreenQueue = finishedWork.updateQueue;
        if (offscreenQueue !== null) {
          let retryQueue = offscreenQueue.retryQueue;
          retryQueue !== null && (offscreenQueue.retryQueue = null, attachSuspenseRetryListeners(finishedWork, retryQueue));
        }
      }
      break;
    }
    case 19: {
      if (recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), flags & Update) {
        let retryQueue = finishedWork.updateQueue;
        retryQueue !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, retryQueue));
      }
      break;
    }
    case 30: {
      if (!0) {
        flags & Ref && !offscreenSubtreeWasHidden && current3 !== null && safelyDetachRef(current3, current3.return);
        let prevMutationContext = pushMutationContext(), prevUpdate = inUpdateViewTransition, isViewTransitionEligible = (
          includesOnlyViewTransitionEligibleLanes(lanes)
        ), props = finishedWork.memoizedProps;
        inUpdateViewTransition = isViewTransitionEligible && getViewTransitionClassName(props.default, props.update) !== "none", recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes), isViewTransitionEligible && (current3 === null || viewTransitionMutationContext && (finishedWork.flags |= Update)), inUpdateViewTransition = prevUpdate, popMutationContext(prevMutationContext);
        break;
      }
      break;
    }
    case 21: {
      if (!1) {
        let scopeInstance = finishedWork.stateNode;
        prepareScopeUpdate(scopeInstance, finishedWork);
      }
      break;
    }
    case 7:
      flags & Ref && !offscreenSubtreeWasHidden && current3 !== null && safelyDetachRef(current3, current3.return), current3 && current3.stateNode !== null && updateFragmentInstanceFiber(finishedWork, current3.stateNode);
    // Fallthrough
    default: {
      recursivelyTraverseMutationEffects(root2, finishedWork, lanes), commitReconciliationEffects(finishedWork, lanes);
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectErrors(prevEffectErrors), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate);
}
function commitReconciliationEffects(finishedWork, committedLanes) {
  let flags = finishedWork.flags;
  flags & Placement && (commitHostPlacement(finishedWork), finishedWork.flags &= ~Placement), flags & Hydrating && (finishedWork.flags &= ~Hydrating);
}
function recursivelyResetForms(parentFiber) {
  if (parentFiber.subtreeFlags & FormReset) {
    let child = parentFiber.child;
    for (; child !== null; )
      resetFormOnFiber(child), child = child.sibling;
  }
}
function resetFormOnFiber(fiber) {
  if (recursivelyResetForms(fiber), fiber.tag === 5 && fiber.flags & FormReset) {
    let formInstance = fiber.stateNode;
    resetFormInstance(formInstance);
  }
}
function commitAfterMutationEffects(root2, finishedWork, committedLanes) {
  commitAfterMutationEffectsOnFiber(finishedWork, root2, committedLanes);
}
function recursivelyTraverseAfterMutationEffects(root2, parentFiber, lanes) {
  if (parentFiber.subtreeFlags & BeforeAndAfterMutationTransitionMask) {
    let child = parentFiber.child;
    for (; child !== null; )
      commitAfterMutationEffectsOnFiber(child, root2, lanes), child = child.sibling;
  } else
    measureNestedViewTransitions(parentFiber, !1);
}
function commitAfterMutationEffectsOnFiber(finishedWork, root2, lanes) {
  let current3 = finishedWork.alternate;
  if (current3 === null) {
    commitEnterViewTransitions(finishedWork, !1);
    return;
  }
  switch (finishedWork.tag) {
    case 3: {
      if (viewTransitionContextChanged = !1, rootViewTransitionNameCanceled = !1, pushViewTransitionCancelableScope(), recursivelyTraverseAfterMutationEffects(root2, finishedWork, lanes), !viewTransitionContextChanged && !rootViewTransitionAffected) {
        let cancelableChildren = viewTransitionCancelableChildren;
        if (cancelableChildren !== null)
          for (let i = 0; i < cancelableChildren.length; i += 3)
            cancelViewTransitionName(
              cancelableChildren[i],
              cancelableChildren[i + 1],
              cancelableChildren[i + 2]
            );
        cancelRootViewTransitionName(root2.containerInfo), rootViewTransitionNameCanceled = !0;
      }
      popViewTransitionCancelableScope(null);
      break;
    }
    case 5: {
      recursivelyTraverseAfterMutationEffects(root2, finishedWork, lanes);
      break;
    }
    case 4: {
      let prevContextChanged = viewTransitionContextChanged;
      viewTransitionContextChanged = !1, recursivelyTraverseAfterMutationEffects(root2, finishedWork, lanes), viewTransitionContextChanged && (rootViewTransitionAffected = !0), viewTransitionContextChanged = prevContextChanged;
      break;
    }
    case 22: {
      finishedWork.memoizedState !== null || (current3.memoizedState !== null ? commitEnterViewTransitions(finishedWork, !1) : recursivelyTraverseAfterMutationEffects(root2, finishedWork, lanes));
      break;
    }
    case 30: {
      let prevContextChanged = viewTransitionContextChanged, prevCancelableChildren = pushViewTransitionCancelableScope();
      viewTransitionContextChanged = !1, recursivelyTraverseAfterMutationEffects(root2, finishedWork, lanes), viewTransitionContextChanged && (finishedWork.flags |= Update);
      let inViewport = measureUpdateViewTransition(
        current3,
        finishedWork,
        !1
      );
      if ((finishedWork.flags & Update) === NoFlags || !inViewport)
        prevCancelableChildren === null || (prevCancelableChildren.push.apply(
          prevCancelableChildren,
          viewTransitionCancelableChildren
        ), popViewTransitionCancelableScope(prevCancelableChildren));
      else {
        let props = finishedWork.memoizedProps;
        scheduleViewTransitionEvent(finishedWork, props.onUpdate), popViewTransitionCancelableScope(prevCancelableChildren);
      }
      (finishedWork.flags & AffectedParentLayout) !== NoFlags ? viewTransitionContextChanged = !0 : viewTransitionContextChanged = prevContextChanged;
      break;
    }
    default: {
      recursivelyTraverseAfterMutationEffects(root2, finishedWork, lanes);
      break;
    }
  }
}
function commitLayoutEffects(finishedWork, root2, committedLanes) {
  inProgressLanes = committedLanes, inProgressRoot = root2, resetComponentEffectTimers();
  let current3 = finishedWork.alternate;
  commitLayoutEffectOnFiber(root2, current3, finishedWork, committedLanes), inProgressLanes = null, inProgressRoot = null;
}
function recursivelyTraverseLayoutEffects(root2, parentFiber, lanes) {
  if (parentFiber.subtreeFlags & LayoutMask) {
    let child = parentFiber.child;
    for (; child !== null; ) {
      let current3 = child.alternate;
      commitLayoutEffectOnFiber(root2, current3, child, lanes), child = child.sibling;
    }
  }
}
function disappearLayoutEffects(finishedWork, layoutEffectTraversalFlags) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate();
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 14:
    case 15: {
      commitHookLayoutUnmountEffects(
        finishedWork,
        finishedWork.return,
        4
      ), recursivelyTraverseDisappearLayoutEffects(
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
    case 1: {
      safelyDetachRef(finishedWork, finishedWork.return);
      let instance = finishedWork.stateNode;
      typeof instance.componentWillUnmount == "function" && safelyCallComponentWillUnmount(
        finishedWork,
        finishedWork.return,
        instance
      ), recursivelyTraverseDisappearLayoutEffects(
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
    case 27:
      supportsSingletons && (layoutEffectTraversalFlags & IncludeHostSingletons) !== NoLayoutEffectTraversalFlags && commitHostSingletonRelease(finishedWork);
    case 5: {
      safelyDetachRef(finishedWork, finishedWork.return), // HostHoistable shares this case via fallthrough but must not be
      // attributed to fragment instances. HostText has its own case below.
      (finishedWork.tag === 5 || finishedWork.tag === 27) && commitFragmentInstanceDeletionEffects(finishedWork), recursivelyTraverseDisappearLayoutEffects(
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
    case 6: {
      commitFragmentInstanceDeletionEffects(finishedWork);
      break;
    }
    case 26: {
      if (safelyDetachRef(finishedWork, finishedWork.return), supportsResources) {
        let instance = finishedWork.stateNode;
        finishedWork.memoizedState === null && instance !== null && !offscreenSubtreeWasHidden && unmountHoistable(instance);
      }
      recursivelyTraverseDisappearLayoutEffects(
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
    case 22: {
      finishedWork.memoizedState !== null || recursivelyTraverseDisappearLayoutEffects(
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
    case 30: {
      safelyDetachRef(finishedWork, finishedWork.return), recursivelyTraverseDisappearLayoutEffects(
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
    case 7:
      safelyDetachRef(finishedWork, finishedWork.return);
    default: {
      recursivelyTraverseDisappearLayoutEffects(
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectErrors(prevEffectErrors), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate);
}
function recursivelyTraverseDisappearLayoutEffects(parentFiber, layoutEffectTraversalFlags) {
  let child = parentFiber.child;
  for (; child !== null; )
    disappearLayoutEffects(child, layoutEffectTraversalFlags), child = child.sibling;
}
function reappearLayoutEffects(finishedRoot, current3, finishedWork, layoutEffectTraversalFlags) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate(), flags = finishedWork.flags, includeWorkInProgressEffects = (layoutEffectTraversalFlags & IncludeWorkInProgressEffects) !== NoLayoutEffectTraversalFlags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15: {
      recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      ), commitHookLayoutEffects(finishedWork, 4);
      break;
    }
    case 1: {
      recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      ), commitClassDidMount(finishedWork), commitClassHiddenCallbacks(finishedWork), includeWorkInProgressEffects && flags & Callback && commitClassCallbacks(finishedWork), safelyAttachRef(finishedWork, finishedWork.return);
      break;
    }
    // Unlike commitLayoutEffectsOnFiber, we don't need to handle HostRoot
    // because this function only visits nodes that are inside an
    // Offscreen fiber.
    // case HostRoot: {
    //  ...
    // }
    case 27:
      supportsSingletons && (layoutEffectTraversalFlags & IncludeHostSingletons) !== NoLayoutEffectTraversalFlags && commitHostSingletonAcquisition(finishedWork);
    case 5: {
      (finishedWork.tag === 5 || finishedWork.tag === 27) && commitFragmentInstanceInsertionEffects(finishedWork), recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      ), includeWorkInProgressEffects && current3 === null && flags & Update && commitHostMount(finishedWork), safelyAttachRef(finishedWork, finishedWork.return);
      break;
    }
    case 6: {
      commitFragmentInstanceInsertionEffects(finishedWork);
      break;
    }
    case 26: {
      if (supportsResources) {
        let instance = finishedWork.stateNode;
        finishedWork.memoizedState === null && instance !== null && !offscreenSubtreeIsHidden && mountHoistable(
          getHoistableRoot(instance.ownerDocument),
          finishedWork.type,
          instance
        );
      }
      recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      ), includeWorkInProgressEffects && current3 === null && flags & Update && commitHostMount(finishedWork), safelyAttachRef(finishedWork, finishedWork.return);
      break;
    }
    case 12: {
      if (includeWorkInProgressEffects && flags & Update) {
        let prevProfilerEffectDuration = pushNestedEffectDurations();
        recursivelyTraverseReappearLayoutEffects(
          finishedRoot,
          finishedWork,
          layoutEffectTraversalFlags
        );
        let profilerInstance = finishedWork.stateNode;
        !1, commitProfilerUpdate(
          finishedWork,
          current3,
          commitStartTime,
          profilerInstance.effectDuration
        );
      } else
        recursivelyTraverseReappearLayoutEffects(
          finishedRoot,
          finishedWork,
          layoutEffectTraversalFlags
        );
      break;
    }
    case 31: {
      recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      ), includeWorkInProgressEffects && flags & Update && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
      break;
    }
    case 13: {
      recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      ), includeWorkInProgressEffects && flags & Update && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
      break;
    }
    case 22: {
      finishedWork.memoizedState !== null || recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      ), safelyAttachRef(finishedWork, finishedWork.return);
      break;
    }
    case 30: {
      if (!0) {
        recursivelyTraverseReappearLayoutEffects(
          finishedRoot,
          finishedWork,
          layoutEffectTraversalFlags
        ), safelyAttachRef(finishedWork, finishedWork.return);
        break;
      }
      break;
    }
    case 7:
      safelyAttachRef(finishedWork, finishedWork.return);
    default: {
      recursivelyTraverseReappearLayoutEffects(
        finishedRoot,
        finishedWork,
        layoutEffectTraversalFlags
      );
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectErrors(prevEffectErrors), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate);
}
function recursivelyTraverseReappearLayoutEffects(finishedRoot, parentFiber, layoutEffectTraversalFlags) {
  let childLayoutEffectTraversalFlags = (parentFiber.subtreeFlags & LayoutMask) !== NoFlags ? layoutEffectTraversalFlags : layoutEffectTraversalFlags & ~IncludeWorkInProgressEffects, child = parentFiber.child;
  for (; child !== null; ) {
    let current3 = child.alternate;
    reappearLayoutEffects(
      finishedRoot,
      current3,
      child,
      childLayoutEffectTraversalFlags
    ), child = child.sibling;
  }
}
function commitOffscreenPassiveMountEffects(current3, finishedWork, instance) {
  let previousCache = null;
  current3 !== null && current3.memoizedState !== null && current3.memoizedState.cachePool !== null && (previousCache = current3.memoizedState.cachePool.pool);
  let nextCache = null;
  if (finishedWork.memoizedState !== null && finishedWork.memoizedState.cachePool !== null && (nextCache = finishedWork.memoizedState.cachePool.pool), nextCache !== previousCache && (nextCache != null && retainCache(nextCache), previousCache != null && releaseCache(previousCache)), !1) {
    let offscreenState = finishedWork.memoizedState, queue = finishedWork.updateQueue, isHidden = offscreenState !== null;
    if (queue !== null) {
      if (isHidden) {
        let transitions = queue.transitions;
        transitions !== null && transitions.forEach((transition) => {
          instance._transitions === null && (instance._transitions = /* @__PURE__ */ new Set()), instance._transitions.add(transition);
        });
        let markerInstances = queue.markerInstances;
        markerInstances !== null && markerInstances.forEach((markerInstance) => {
          let markerTransitions = markerInstance.transitions;
          markerTransitions !== null && markerTransitions.forEach((transition) => {
            instance._transitions === null ? instance._transitions = /* @__PURE__ */ new Set() : instance._transitions.has(transition) && (markerInstance.pendingBoundaries === null && (markerInstance.pendingBoundaries = /* @__PURE__ */ new Map()), instance._pendingMarkers === null && (instance._pendingMarkers = /* @__PURE__ */ new Set()), instance._pendingMarkers.add(markerInstance));
          });
        });
      }
      finishedWork.updateQueue = null;
    }
    commitTransitionProgress(finishedWork), isHidden || (instance._transitions = null, instance._pendingMarkers = null);
  }
}
function commitCachePassiveMountEffect(current3, finishedWork) {
  let previousCache = null;
  finishedWork.alternate !== null && (previousCache = finishedWork.alternate.memoizedState.cache);
  let nextCache = finishedWork.memoizedState.cache;
  nextCache !== previousCache && (retainCache(nextCache), previousCache != null && releaseCache(previousCache));
}
function commitTracingMarkerPassiveMountEffect(finishedWork) {
  let instance = finishedWork.stateNode;
  instance.transitions !== null && instance.pendingBoundaries === null && (addMarkerCompleteCallbackToPendingTransition(
    finishedWork.memoizedProps.name,
    instance.transitions
  ), instance.transitions = null, instance.pendingBoundaries = null, instance.aborts = null, instance.name = null);
}
function commitPassiveMountEffects(root2, finishedWork, committedLanes, committedTransitions, renderEndTime) {
  resetComponentEffectTimers(), commitPassiveMountOnFiber(
    root2,
    finishedWork,
    committedLanes,
    committedTransitions,
    0
  );
}
function recursivelyTraversePassiveMountEffects(root2, parentFiber, committedLanes, committedTransitions, endTime) {
  let isViewTransitionEligible = includesOnlyViewTransitionEligibleLanes(committedLanes), subtreeMask = isViewTransitionEligible ? PassiveTransitionMask : PassiveMask;
  if (parentFiber.subtreeFlags & subtreeMask || // If this subtree rendered with profiling this commit, we need to visit it to log it.
  !1) {
    let child = parentFiber.child;
    for (; child !== null; )
      if (!1) {
        let nextSibling = child.sibling;
        commitPassiveMountOnFiber(
          root2,
          child,
          committedLanes,
          committedTransitions,
          nextSibling !== null ? nextSibling.actualStartTime : endTime
        ), child = nextSibling;
      } else
        commitPassiveMountOnFiber(
          root2,
          child,
          committedLanes,
          committedTransitions,
          0
        ), child = child.sibling;
  } else isViewTransitionEligible && restoreNestedViewTransitions(parentFiber);
}
var inHydratedSubtree = !1;
function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions, endTime) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate(), prevDeepEquality = pushDeepEquality(), isViewTransitionEligible = includesOnlyViewTransitionEligibleLanes(committedLanes);
  isViewTransitionEligible && finishedWork.alternate === null && // We can't use the Placement flag here because it gets reset earlier. Instead,
  // we check if this is the root of the insertion by checking if the parent
  // was previous existing.
  finishedWork.return !== null && finishedWork.return.alternate !== null && restoreEnterOrExitViewTransitions(finishedWork);
  let flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15: {
      !1, recursivelyTraversePassiveMountEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ), flags & Passive && commitHookPassiveMountEffects(
        finishedWork,
        9
      );
      break;
    }
    case 1: {
      !1, recursivelyTraversePassiveMountEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      );
      break;
    }
    case 3: {
      let prevProfilerEffectDuration = pushNestedEffectDurations(), wasInHydratedSubtree = inHydratedSubtree;
      if (!1, recursivelyTraversePassiveMountEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ), !1, isViewTransitionEligible && supportsMutation && rootViewTransitionNameCanceled && restoreRootViewTransitionName(finishedRoot.containerInfo), flags & Passive) {
        let previousCache = null;
        finishedWork.alternate !== null && (previousCache = finishedWork.alternate.memoizedState.cache);
        let nextCache = finishedWork.memoizedState.cache;
        if (nextCache !== previousCache && (retainCache(nextCache), previousCache != null && releaseCache(previousCache)), !1) {
          let incompleteTransitions = finishedWork.stateNode.incompleteTransitions;
          committedTransitions !== null && (committedTransitions.forEach((transition) => {
            addTransitionStartCallbackToPendingTransition(transition);
          }), clearTransitionsForLanes(finishedRoot, committedLanes)), incompleteTransitions.forEach((markerInstance, transition) => {
            let pendingBoundaries = markerInstance.pendingBoundaries;
            (pendingBoundaries === null || pendingBoundaries.size === 0) && (markerInstance.aborts === null && addTransitionCompleteCallbackToPendingTransition(transition), incompleteTransitions.delete(transition));
          }), clearTransitionsForLanes(finishedRoot, committedLanes);
        }
      }
      !1;
      break;
    }
    case 12: {
      if (flags & Passive) {
        let prevProfilerEffectDuration = pushNestedEffectDurations();
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          endTime
        );
        let profilerInstance = finishedWork.stateNode;
        !1, commitProfilerPostCommit(
          finishedWork,
          finishedWork.alternate,
          // This value will still reflect the previous commit phase.
          // It does not get reset until the start of the next commit phase.
          commitStartTime,
          profilerInstance.passiveEffectDuration
        );
      } else
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          endTime
        );
      break;
    }
    case 31: {
      let wasInHydratedSubtree = inHydratedSubtree;
      if (!1) {
        let prevState = finishedWork.alternate !== null ? finishedWork.alternate.memoizedState : null, nextState = finishedWork.memoizedState;
        if (prevState !== null && nextState === null) {
          let deletions = finishedWork.deletions;
          if (deletions !== null && deletions.length > 0 && deletions[0].tag === 18) {
            inHydratedSubtree = !1;
            let hydrationErrors2 = prevState.hydrationErrors;
            if (hydrationErrors2 !== null) {
              let startTime = finishedWork.actualStartTime;
              logComponentErrored(
                finishedWork,
                startTime,
                endTime,
                hydrationErrors2
              );
            }
          } else
            inHydratedSubtree = !0;
        } else
          inHydratedSubtree = !1;
      }
      recursivelyTraversePassiveMountEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ), !1;
      break;
    }
    case 13: {
      let wasInHydratedSubtree = inHydratedSubtree;
      if (!1) {
        let prevState = finishedWork.alternate !== null ? finishedWork.alternate.memoizedState : null, nextState = finishedWork.memoizedState;
        if (prevState !== null && prevState.dehydrated !== null && (nextState === null || nextState.dehydrated === null)) {
          let deletions = finishedWork.deletions;
          if (deletions !== null && deletions.length > 0 && deletions[0].tag === 18) {
            inHydratedSubtree = !1;
            let hydrationErrors2 = prevState.hydrationErrors;
            if (hydrationErrors2 !== null) {
              let startTime = finishedWork.actualStartTime;
              logComponentErrored(
                finishedWork,
                startTime,
                endTime,
                hydrationErrors2
              );
            }
          } else
            inHydratedSubtree = !0;
        } else
          inHydratedSubtree = !1;
      }
      recursivelyTraversePassiveMountEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ), !1;
      break;
    }
    case 23: {
      if (!1) {
        let current3 = finishedWork.alternate, instance = finishedWork.stateNode;
        commitOffscreenPassiveMountEffects(current3, finishedWork, instance);
      }
      break;
    }
    case 22: {
      let instance = finishedWork.stateNode, current3 = finishedWork.alternate;
      if (finishedWork.memoizedState !== null)
        isViewTransitionEligible && current3 !== null && current3.memoizedState === null && restoreEnterOrExitViewTransitions(current3), instance._visibility & 2 ? recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          endTime
        ) : recursivelyTraverseAtomicPassiveEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          endTime
        );
      else if (isViewTransitionEligible && current3 !== null && current3.memoizedState !== null && restoreEnterOrExitViewTransitions(finishedWork), instance._visibility & 2)
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          endTime
        );
      else {
        instance._visibility |= 2;
        let includeWorkInProgressEffects = (finishedWork.subtreeFlags & PassiveMask) !== NoFlags || !1;
        if (recursivelyTraverseReconnectPassiveEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          includeWorkInProgressEffects,
          endTime
        ), !1) {
          let startTime = finishedWork.actualStartTime;
          startTime >= 0 && endTime - startTime > 0.05 && logComponentReappeared(finishedWork, startTime, endTime), componentEffectStartTime >= 0 && componentEffectEndTime >= 0 && componentEffectEndTime - componentEffectStartTime > 0.05 && logComponentReappeared(
            finishedWork,
            componentEffectStartTime,
            componentEffectEndTime
          );
        }
      }
      flags & Passive && commitOffscreenPassiveMountEffects(current3, finishedWork, instance);
      break;
    }
    case 24: {
      if (recursivelyTraversePassiveMountEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ), flags & Passive) {
        let current3 = finishedWork.alternate;
        commitCachePassiveMountEffect(current3, finishedWork);
      }
      break;
    }
    case 30:
      if (!0) {
        if (isViewTransitionEligible) {
          let current3 = finishedWork.alternate;
          current3 === null || restoreUpdateViewTransition(current3, finishedWork);
        }
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          endTime
        );
        break;
      }
    case 25:
      if (!1) {
        recursivelyTraversePassiveMountEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          endTime
        ), flags & Passive && commitTracingMarkerPassiveMountEffect(finishedWork);
        break;
      }
    default: {
      recursivelyTraversePassiveMountEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      );
      break;
    }
  }
  if (!1) {
    let isMount = !inHydratedSubtree && finishedWork.alternate === null && finishedWork.return !== null && finishedWork.return.alternate !== null;
    if (isMount) {
      let startTime = finishedWork.actualStartTime;
      startTime >= 0 && endTime - startTime > 0.05 && logComponentMount(finishedWork, startTime, endTime);
    }
    componentEffectStartTime >= 0 && componentEffectEndTime >= 0 && ((componentEffectSpawnedUpdate || componentEffectDuration > 0.05) && logComponentEffect(
      finishedWork,
      componentEffectStartTime,
      componentEffectEndTime,
      componentEffectDuration,
      componentEffectErrors
    ), isMount && componentEffectEndTime - componentEffectStartTime > 0.05 && logComponentMount(
      finishedWork,
      componentEffectStartTime,
      componentEffectEndTime
    ));
  }
  popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectErrors(prevEffectErrors), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate);
}
function recursivelyTraverseReconnectPassiveEffects(finishedRoot, parentFiber, committedLanes, committedTransitions, includeWorkInProgressEffects, endTime) {
  let childShouldIncludeWorkInProgressEffects = includeWorkInProgressEffects && ((parentFiber.subtreeFlags & PassiveMask) !== NoFlags || !1), child = parentFiber.child;
  for (; child !== null; )
    if (!1) {
      let nextSibling = child.sibling;
      reconnectPassiveEffects(
        finishedRoot,
        child,
        committedLanes,
        committedTransitions,
        childShouldIncludeWorkInProgressEffects,
        nextSibling !== null ? nextSibling.actualStartTime : endTime
      ), child = nextSibling;
    } else
      reconnectPassiveEffects(
        finishedRoot,
        child,
        committedLanes,
        committedTransitions,
        childShouldIncludeWorkInProgressEffects,
        endTime
      ), child = child.sibling;
}
function reconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects, endTime) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate(), prevDeepEquality = pushDeepEquality();
  !1;
  let flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15: {
      recursivelyTraverseReconnectPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        includeWorkInProgressEffects,
        endTime
      ), commitHookPassiveMountEffects(finishedWork, 8);
      break;
    }
    // Unlike commitPassiveMountOnFiber, we don't need to handle HostRoot
    // because this function only visits nodes that are inside an
    // Offscreen fiber.
    // case HostRoot: {
    //  ...
    // }
    case 23: {
      if (!1) {
        let current3 = finishedWork.alternate, instance = finishedWork.stateNode;
        commitOffscreenPassiveMountEffects(current3, finishedWork, instance);
      }
      break;
    }
    case 22: {
      let instance = finishedWork.stateNode;
      if (finishedWork.memoizedState !== null ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        includeWorkInProgressEffects,
        endTime
      ) : recursivelyTraverseAtomicPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        includeWorkInProgressEffects,
        endTime
      )), includeWorkInProgressEffects && flags & Passive) {
        let current3 = finishedWork.alternate;
        commitOffscreenPassiveMountEffects(current3, finishedWork, instance);
      }
      break;
    }
    case 24: {
      if (recursivelyTraverseReconnectPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        includeWorkInProgressEffects,
        endTime
      ), includeWorkInProgressEffects && flags & Passive) {
        let current3 = finishedWork.alternate;
        commitCachePassiveMountEffect(current3, finishedWork);
      }
      break;
    }
    case 25:
      if (!1) {
        recursivelyTraverseReconnectPassiveEffects(
          finishedRoot,
          finishedWork,
          committedLanes,
          committedTransitions,
          includeWorkInProgressEffects,
          endTime
        ), includeWorkInProgressEffects && flags & Passive && commitTracingMarkerPassiveMountEffect(finishedWork);
        break;
      }
    default: {
      recursivelyTraverseReconnectPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        includeWorkInProgressEffects,
        endTime
      );
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectErrors(prevEffectErrors), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate);
}
function recursivelyTraverseAtomicPassiveEffects(finishedRoot, parentFiber, committedLanes, committedTransitions, endTime) {
  if (parentFiber.subtreeFlags & PassiveMask || !1) {
    let child = parentFiber.child;
    for (; child !== null; )
      if (!1) {
        let nextSibling = child.sibling;
        commitAtomicPassiveEffects(
          finishedRoot,
          child,
          committedLanes,
          committedTransitions,
          nextSibling !== null ? nextSibling.actualStartTime : endTime
        ), child = nextSibling;
      } else
        commitAtomicPassiveEffects(
          finishedRoot,
          child,
          committedLanes,
          committedTransitions,
          endTime
        ), child = child.sibling;
  }
}
function commitAtomicPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, endTime) {
  let prevDeepEquality = pushDeepEquality();
  !1;
  let flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 22: {
      if (recursivelyTraverseAtomicPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ), flags & Passive) {
        let current3 = finishedWork.alternate, instance = finishedWork.stateNode;
        commitOffscreenPassiveMountEffects(current3, finishedWork, instance);
      }
      break;
    }
    case 24: {
      if (recursivelyTraverseAtomicPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      ), flags & Passive) {
        let current3 = finishedWork.alternate;
        commitCachePassiveMountEffect(current3, finishedWork);
      }
      break;
    }
    default: {
      recursivelyTraverseAtomicPassiveEffects(
        finishedRoot,
        finishedWork,
        committedLanes,
        committedTransitions,
        endTime
      );
      break;
    }
  }
}
function commitPassiveUnmountEffects(finishedWork) {
  resetComponentEffectTimers(), commitPassiveUnmountOnFiber(finishedWork);
}
var suspenseyCommitFlag = ShouldSuspendCommit;
function accumulateSuspenseyCommit(finishedWork, committedLanes, suspendedState) {
  resetAppearingViewTransitions(), accumulateSuspenseyCommitOnFiber(
    finishedWork,
    committedLanes,
    suspendedState
  );
}
function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
  if (parentFiber.subtreeFlags & suspenseyCommitFlag) {
    let child = parentFiber.child;
    for (; child !== null; )
      accumulateSuspenseyCommitOnFiber(child, committedLanes, suspendedState), child = child.sibling;
  }
}
function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
  switch (fiber.tag) {
    case 26: {
      if (recursivelyAccumulateSuspenseyCommit(
        fiber,
        committedLanes,
        suspendedState
      ), fiber.flags & suspenseyCommitFlag)
        if (fiber.memoizedState !== null)
          suspendResource(
            suspendedState,
            // This should always be set by visiting HostRoot first
            currentHoistableRoot,
            fiber.memoizedState,
            fiber.memoizedProps
          );
        else {
          let instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
          (includesOnlySuspenseyCommitEligibleLanes(committedLanes) || maySuspendCommitInSyncRender(type, props)) && suspendInstance(suspendedState, instance, type, props);
        }
      break;
    }
    case 5: {
      if (recursivelyAccumulateSuspenseyCommit(
        fiber,
        committedLanes,
        suspendedState
      ), fiber.flags & suspenseyCommitFlag) {
        let instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
        (includesOnlySuspenseyCommitEligibleLanes(committedLanes) || maySuspendCommitInSyncRender(type, props)) && suspendInstance(suspendedState, instance, type, props);
      }
      break;
    }
    case 3:
    case 4: {
      if (supportsResources) {
        let previousHoistableRoot = currentHoistableRoot, container = fiber.stateNode.containerInfo;
        currentHoistableRoot = getHoistableRoot(container), recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        ), currentHoistableRoot = previousHoistableRoot;
      } else
        recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        );
      break;
    }
    case 22: {
      if (!(fiber.memoizedState !== null)) {
        let current3 = fiber.alternate;
        if (current3 !== null && current3.memoizedState !== null) {
          let prevFlags = suspenseyCommitFlag;
          suspenseyCommitFlag = MaySuspendCommit, recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          ), suspenseyCommitFlag = prevFlags;
        } else
          recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          );
      }
      break;
    }
    case 30:
      if (!0) {
        if ((fiber.flags & suspenseyCommitFlag) !== NoFlags) {
          let name = fiber.memoizedProps.name;
          if (name != null && name !== "auto") {
            let state = fiber.stateNode;
            state.paired = null, trackAppearingViewTransition(name, state);
          }
        }
        recursivelyAccumulateSuspenseyCommit(
          fiber,
          committedLanes,
          suspendedState
        );
        break;
      }
    default:
      recursivelyAccumulateSuspenseyCommit(
        fiber,
        committedLanes,
        suspendedState
      );
  }
}
function detachAlternateSiblings(parentFiber) {
  let previousFiber = parentFiber.alternate;
  if (previousFiber !== null) {
    let detachedChild = previousFiber.child;
    if (detachedChild !== null) {
      previousFiber.child = null;
      do {
        let detachedSibling = detachedChild.sibling;
        detachedChild.sibling = null, detachedChild = detachedSibling;
      } while (detachedChild !== null);
    }
  }
}
function recursivelyTraversePassiveUnmountEffects(parentFiber) {
  let deletions = parentFiber.deletions;
  if ((parentFiber.flags & ChildDeletion) !== NoFlags) {
    if (deletions !== null)
      for (let i = 0; i < deletions.length; i++) {
        let childToDelete = deletions[i], prevEffectStart = pushComponentEffectStart();
        nextEffect = childToDelete, commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
          childToDelete,
          parentFiber
        ), !1, popComponentEffectStart(prevEffectStart);
      }
    detachAlternateSiblings(parentFiber);
  }
  if (parentFiber.subtreeFlags & PassiveMask) {
    let child = parentFiber.child;
    for (; child !== null; )
      commitPassiveUnmountOnFiber(child), child = child.sibling;
  }
}
function commitPassiveUnmountOnFiber(finishedWork) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate();
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15: {
      recursivelyTraversePassiveUnmountEffects(finishedWork), finishedWork.flags & Passive && commitHookPassiveUnmountEffects(
        finishedWork,
        finishedWork.return,
        9
      );
      break;
    }
    case 3: {
      let prevProfilerEffectDuration = pushNestedEffectDurations();
      if (recursivelyTraversePassiveUnmountEffects(finishedWork), !1) {
        let finishedRoot = finishedWork.stateNode;
        finishedRoot.passiveEffectDuration += popNestedEffectDurations(
          prevProfilerEffectDuration
        );
      }
      break;
    }
    case 12: {
      let prevProfilerEffectDuration = pushNestedEffectDurations();
      if (recursivelyTraversePassiveUnmountEffects(finishedWork), !1) {
        let profilerInstance = finishedWork.stateNode;
        profilerInstance.passiveEffectDuration += bubbleNestedEffectDurations(
          prevProfilerEffectDuration
        );
      }
      break;
    }
    case 22: {
      let instance = finishedWork.stateNode;
      finishedWork.memoizedState !== null && instance._visibility & 2 && // For backwards compatibility, don't unmount when a tree suspends. In
      // the future we may change this to unmount after a delay.
      (finishedWork.return === null || finishedWork.return.tag !== 13) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork), !1) : recursivelyTraversePassiveUnmountEffects(finishedWork);
      break;
    }
    default: {
      recursivelyTraversePassiveUnmountEffects(finishedWork);
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate), popComponentEffectErrors(prevEffectErrors);
}
function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
  let deletions = parentFiber.deletions;
  if ((parentFiber.flags & ChildDeletion) !== NoFlags) {
    if (deletions !== null)
      for (let i = 0; i < deletions.length; i++) {
        let childToDelete = deletions[i], prevEffectStart = pushComponentEffectStart();
        nextEffect = childToDelete, commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
          childToDelete,
          parentFiber
        ), !1, popComponentEffectStart(prevEffectStart);
      }
    detachAlternateSiblings(parentFiber);
  }
  let child = parentFiber.child;
  for (; child !== null; )
    disconnectPassiveEffect(child), child = child.sibling;
}
function disconnectPassiveEffect(finishedWork) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate();
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15: {
      commitHookPassiveUnmountEffects(
        finishedWork,
        finishedWork.return,
        8
      ), recursivelyTraverseDisconnectPassiveEffects(finishedWork);
      break;
    }
    case 22: {
      let instance = finishedWork.stateNode;
      instance._visibility & 2 && (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork));
      break;
    }
    default: {
      recursivelyTraverseDisconnectPassiveEffects(finishedWork);
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate), popComponentEffectErrors(prevEffectErrors);
}
function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
  for (; nextEffect !== null; ) {
    let fiber = nextEffect;
    commitPassiveUnmountInsideDeletedTreeOnFiber(fiber, nearestMountedAncestor);
    let child = fiber.child;
    child !== null ? (child.return = fiber, nextEffect = child) : commitPassiveUnmountEffectsInsideOfDeletedTree_complete(
      deletedSubtreeRoot
    );
  }
}
function commitPassiveUnmountEffectsInsideOfDeletedTree_complete(deletedSubtreeRoot) {
  for (; nextEffect !== null; ) {
    let fiber = nextEffect, sibling = fiber.sibling, returnFiber = fiber.return;
    if (detachFiberAfterEffects(fiber), fiber === deletedSubtreeRoot) {
      nextEffect = null;
      return;
    }
    if (sibling !== null) {
      sibling.return = returnFiber, nextEffect = sibling;
      return;
    }
    nextEffect = returnFiber;
  }
}
function commitPassiveUnmountInsideDeletedTreeOnFiber(current3, nearestMountedAncestor) {
  let prevEffectStart = pushComponentEffectStart(), prevEffectDuration = pushComponentEffectDuration(), prevEffectErrors = pushComponentEffectErrors(), prevEffectDidSpawnUpdate = pushComponentEffectDidSpawnUpdate();
  switch (current3.tag) {
    case 0:
    case 11:
    case 15: {
      commitHookPassiveUnmountEffects(
        current3,
        nearestMountedAncestor,
        8
      );
      break;
    }
    // TODO: run passive unmount effects when unmounting a root.
    // Because passive unmount effects are not currently run,
    // the cache instance owned by the root will never be freed.
    // When effects are run, the cache should be freed here:
    // case HostRoot: {
    //   const cache = current.memoizedState.cache;
    //   releaseCache(cache);
    //   break;
    // }
    case 23:
    case 22: {
      if (current3.memoizedState !== null && current3.memoizedState.cachePool !== null) {
        let cache = current3.memoizedState.cachePool.pool;
        cache != null && retainCache(cache);
      }
      break;
    }
    case 13: {
      if (!1) {
        let offscreenFiber = current3.child, instance = offscreenFiber.stateNode, transitions = instance._transitions;
        if (transitions !== null) {
          let abortReason = {
            reason: "suspense",
            name: current3.memoizedProps.name || null
          };
          (current3.memoizedState === null || current3.memoizedState.dehydrated === null) && (abortParentMarkerTransitionsForDeletedFiber(
            offscreenFiber,
            abortReason,
            transitions,
            instance,
            !0
          ), nearestMountedAncestor !== null && abortParentMarkerTransitionsForDeletedFiber(
            nearestMountedAncestor,
            abortReason,
            transitions,
            instance,
            !1
          ));
        }
      }
      break;
    }
    case 24: {
      let cache = current3.memoizedState.cache;
      releaseCache(cache);
      break;
    }
    case 25: {
      if (!1) {
        let transitions = current3.stateNode.transitions;
        if (transitions !== null) {
          let abortReason = {
            reason: "marker",
            name: current3.memoizedProps.name
          };
          abortParentMarkerTransitionsForDeletedFiber(
            current3,
            abortReason,
            transitions,
            null,
            !0
          ), nearestMountedAncestor !== null && abortParentMarkerTransitionsForDeletedFiber(
            nearestMountedAncestor,
            abortReason,
            transitions,
            null,
            !1
          );
        }
      }
      break;
    }
  }
  !1, popComponentEffectStart(prevEffectStart), popComponentEffectDuration(prevEffectDuration), popComponentEffectDidSpawnUpdate(prevEffectDidSpawnUpdate), popComponentEffectErrors(prevEffectErrors);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberApplyGesture.js
var viewTransitionContextChanged2 = !1;
function detectMutationOrInsertClones(finishedWork) {
  return !0;
}
var CLONE_UPDATE = 0, CLONE_EXIT = 1, CLONE_UNHIDE = 2, CLONE_APPEARING_PAIR = 3, CLONE_UNCHANGED = 4, INSERT_EXIT = 5, INSERT_APPEND = 6, INSERT_APPEARING_PAIR = 7;
function applyViewTransitionToClones(name, className, clones, fiber) {
  for (let i = 0; i < clones.length; i++)
    applyViewTransitionName(
      clones[i],
      i === 0 ? name : (
        // If we have multiple Host Instances below, we add a suffix to the name to give
        // each one a unique name.
        name + "_" + i
      ),
      className
    );
  !1;
}
function trackDeletedPairViewTransitions(deletion) {
  if (appearingViewTransitions === null || appearingViewTransitions.size === 0)
    return;
  let pairs = appearingViewTransitions;
  if ((deletion.subtreeFlags & ViewTransitionNamedStatic) === NoFlags)
    return;
  let child = deletion.child;
  for (; child !== null; ) {
    if (!(child.tag === 22 && child.memoizedState !== null)) {
      if (child.tag === 30 && (child.flags & ViewTransitionNamedStatic) !== NoFlags) {
        let props = child.memoizedProps, name = props.name;
        if (name != null && name !== "auto") {
          let pair = pairs.get(name);
          if (pair !== void 0) {
            pairs.delete(name);
            let className = getViewTransitionClassName(
              props.default,
              props.share
            );
            if (className !== "none") {
              let oldInstance = pair, newInstance = child.stateNode;
              oldInstance.paired = newInstance, newInstance.paired = oldInstance;
              let clones = oldInstance.clones;
              clones !== null && applyViewTransitionToClones(name, className, clones, child);
            }
            if (pairs.size === 0)
              break;
          }
        }
      }
      trackDeletedPairViewTransitions(child);
    }
    child = child.sibling;
  }
}
function trackEnterViewTransitions2(deletion) {
  if (deletion.tag === 30) {
    let props = deletion.memoizedProps, name = getViewTransitionName(props, deletion.stateNode), pair = appearingViewTransitions !== null ? appearingViewTransitions.get(name) : void 0, className = getViewTransitionClassName(
      props.default,
      pair !== void 0 ? props.share : props.enter
    );
    if (className !== "none" && pair !== void 0) {
      appearingViewTransitions.delete(name);
      let oldInstance = pair, newInstance = deletion.stateNode;
      oldInstance.paired = newInstance, newInstance.paired = oldInstance;
      let clones = oldInstance.clones;
      clones !== null && applyViewTransitionToClones(name, className, clones, deletion);
    }
    trackDeletedPairViewTransitions(deletion);
  } else if ((deletion.subtreeFlags & ViewTransitionStatic) !== NoFlags) {
    let child = deletion.child;
    for (; child !== null; )
      trackEnterViewTransitions2(child), child = child.sibling;
  } else
    trackDeletedPairViewTransitions(deletion);
}
function applyAppearingPairViewTransition(child) {
  if ((child.flags & ViewTransitionNamedStatic) !== NoFlags) {
    let state = child.stateNode;
    if (state.paired) {
      let props = child.memoizedProps;
      if (props.name == null || props.name === "auto")
        throw new Error(
          "Found a pair with an auto name. This is a bug in React."
        );
      let name = props.name, className = getViewTransitionClassName(
        props.default,
        props.share
      );
      if (className !== "none") {
        let clones = state.clones;
        clones !== null && applyViewTransitionToClones(name, className, clones, child), scheduleGestureTransitionEvent(child, props.onGestureShare);
      }
    }
  }
}
function applyExitViewTransition(placement) {
  let state = placement.stateNode, props = placement.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
    props.default,
    // Note that just because we don't have a pair yet doesn't mean we won't find one
    // later. However, that doesn't matter because if we do the class name that wins
    // is the one applied by the "new" side anyway.
    state.paired ? props.share : props.exit
  );
  if (className !== "none") {
    let clones = state.clones;
    clones !== null && applyViewTransitionToClones(name, className, clones, placement), state.paired ? scheduleGestureTransitionEvent(placement, props.onGestureShare) : (scheduleGestureTransitionEvent(placement, props.onGestureExit), !1);
  }
}
function applyNestedViewTransition(child) {
  let state = child.stateNode, props = child.memoizedProps, name = getViewTransitionName(props, state), className = getViewTransitionClassName(
    props.default,
    props.update
  );
  if (className !== "none") {
    let clones = state.clones;
    clones !== null && applyViewTransitionToClones(name, className, clones, child);
  }
}
function applyUpdateViewTransition(current3, finishedWork) {
  let state = finishedWork.stateNode, newProps = current3.memoizedProps, oldProps = finishedWork.memoizedProps, oldName = getViewTransitionName(oldProps, state), className = getViewTransitionClassName(
    newProps.default,
    newProps.update
  );
  if (className === "none")
    return;
  let clones = state.clones;
  clones !== null && applyViewTransitionToClones(oldName, className, clones, finishedWork);
}
function recursivelyInsertNew(parentFiber, hostParentClone, parentViewTransition, visitPhase) {
  if (visitPhase === INSERT_APPEARING_PAIR && parentViewTransition === null && (parentFiber.subtreeFlags & (ViewTransitionNamedStatic | Placement)) === NoFlags)
    return;
  let child = parentFiber.child;
  for (; child !== null; )
    recursivelyInsertNewFiber(
      child,
      hostParentClone,
      parentViewTransition,
      visitPhase
    ), child = child.sibling;
}
function recursivelyInsertNewFiber(finishedWork, hostParentClone, parentViewTransition, visitPhase) {
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 14:
    case 15: {
      recursivelyInsertNew(
        finishedWork,
        hostParentClone,
        parentViewTransition,
        visitPhase
      ), finishedWork.flags & Update && commitHookEffectListMount(3, finishedWork);
      break;
    }
    case 26:
      if (supportsResources) {
        recursivelyInsertNew(
          finishedWork,
          hostParentClone,
          parentViewTransition,
          visitPhase
        );
        break;
      }
    case 27:
      if (supportsSingletons) {
        recursivelyInsertNew(
          finishedWork,
          hostParentClone,
          parentViewTransition,
          visitPhase
        );
        break;
      }
    case 5: {
      let instance = finishedWork.stateNode;
      visitPhase !== INSERT_APPEARING_PAIR ? (appendChild(hostParentClone, instance), trackHostMutation(), recursivelyInsertNew(
        finishedWork,
        instance,
        null,
        INSERT_APPEARING_PAIR
      )) : recursivelyInsertNew(finishedWork, instance, null, visitPhase), parentViewTransition !== null && (parentViewTransition.clones === null ? parentViewTransition.clones = [instance] : parentViewTransition.clones.push(instance));
      break;
    }
    case 6: {
      let textInstance = finishedWork.stateNode;
      if (textInstance === null)
        throw new Error(
          "This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue."
        );
      visitPhase !== INSERT_APPEARING_PAIR && (appendChild(hostParentClone, textInstance), trackHostMutation());
      break;
    }
    case 4:
      break;
    case 22: {
      finishedWork.memoizedState !== null || recursivelyInsertNew(
        finishedWork,
        hostParentClone,
        parentViewTransition,
        visitPhase
      );
      break;
    }
    case 30:
      let prevMutationContext = pushMutationContext(), viewTransitionState = finishedWork.stateNode;
      viewTransitionState.clones = null;
      let nextPhase;
      visitPhase === INSERT_EXIT ? nextPhase = INSERT_APPEND : nextPhase = visitPhase, recursivelyInsertNew(
        finishedWork,
        hostParentClone,
        viewTransitionState,
        nextPhase
      ), visitPhase === INSERT_EXIT ? applyExitViewTransition(finishedWork) : (visitPhase === INSERT_APPEARING_PAIR || visitPhase === INSERT_APPEND) && applyAppearingPairViewTransition(finishedWork), popMutationContext(prevMutationContext);
      break;
    default: {
      recursivelyInsertNew(
        finishedWork,
        hostParentClone,
        parentViewTransition,
        visitPhase
      );
      break;
    }
  }
}
function recursivelyInsertClonesFromExistingTree(parentFiber, hostParentClone, parentViewTransition, visitPhase) {
  let child = parentFiber.child;
  for (; child !== null; ) {
    switch (child.tag) {
      case 5: {
        let instance = child.stateNode, nextPhase2;
        switch (visitPhase) {
          case CLONE_EXIT:
          case CLONE_UNHIDE:
          case CLONE_APPEARING_PAIR:
            nextPhase2 = (child.subtreeFlags & ViewTransitionNamedStatic) !== NoFlags ? CLONE_APPEARING_PAIR : CLONE_UNCHANGED;
            break;
          default:
            nextPhase2 = CLONE_UNCHANGED;
        }
        let clone;
        nextPhase2 !== CLONE_UNCHANGED ? (clone = cloneMutableInstance(instance, !1), recursivelyInsertClonesFromExistingTree(
          child,
          clone,
          null,
          nextPhase2
        )) : clone = cloneMutableInstance(instance, !0), appendChild(hostParentClone, clone), parentViewTransition !== null && (parentViewTransition.clones === null ? parentViewTransition.clones = [clone] : parentViewTransition.clones.push(clone)), (visitPhase === CLONE_EXIT || visitPhase === CLONE_UNHIDE) && (unhideInstance(clone, child.memoizedProps), trackHostMutation());
        break;
      }
      case 6: {
        let textInstance = child.stateNode;
        if (textInstance === null)
          throw new Error(
            "This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue."
          );
        let clone = cloneMutableTextInstance(textInstance);
        appendChild(hostParentClone, clone), (visitPhase === CLONE_EXIT || visitPhase === CLONE_UNHIDE) && (unhideTextInstance(clone, child.memoizedProps), trackHostMutation());
        break;
      }
      case 4:
        break;
      case 22: {
        child.memoizedState !== null || recursivelyInsertClonesFromExistingTree(
          child,
          hostParentClone,
          parentViewTransition,
          visitPhase
        );
        break;
      }
      case 30:
        let prevMutationContext = pushMutationContext(), viewTransitionState = child.stateNode;
        viewTransitionState.clones = null, child.flags &= ~Update;
        let nextPhase;
        visitPhase === CLONE_EXIT ? nextPhase = CLONE_UNHIDE : visitPhase === CLONE_UPDATE ? nextPhase = CLONE_UNCHANGED : nextPhase = visitPhase, recursivelyInsertClonesFromExistingTree(
          child,
          hostParentClone,
          viewTransitionState,
          nextPhase
        ), visitPhase === CLONE_EXIT ? applyExitViewTransition(child) : visitPhase === CLONE_APPEARING_PAIR || visitPhase === CLONE_UNHIDE ? applyAppearingPairViewTransition(child) : visitPhase === CLONE_UPDATE && applyNestedViewTransition(child), popMutationContext(prevMutationContext);
        break;
      default: {
        recursivelyInsertClonesFromExistingTree(
          child,
          hostParentClone,
          parentViewTransition,
          visitPhase
        );
        break;
      }
    }
    child = child.sibling;
  }
}
function recursivelyInsertClones(parentFiber, hostParentClone, parentViewTransition, visitPhase) {
  let deletions = parentFiber.deletions;
  if (deletions !== null)
    for (let i = 0; i < deletions.length; i++) {
      let childToDelete = deletions[i];
      trackEnterViewTransitions2(childToDelete), trackHostMutation();
    }
  if (parentFiber.alternate === null || (parentFiber.subtreeFlags & MutationMask) !== NoFlags) {
    let child = parentFiber.child;
    for (; child !== null; )
      insertDestinationClonesOfFiber(
        child,
        hostParentClone,
        parentViewTransition,
        visitPhase
      ), child = child.sibling;
  } else
    recursivelyInsertClonesFromExistingTree(
      parentFiber,
      hostParentClone,
      parentViewTransition,
      visitPhase
    );
}
function insertDestinationClonesOfFiber(finishedWork, hostParentClone, parentViewTransition, visitPhase) {
  let current3 = finishedWork.alternate;
  if (current3 === null) {
    recursivelyInsertNewFiber(
      finishedWork,
      hostParentClone,
      parentViewTransition,
      INSERT_EXIT
    );
    return;
  }
  let flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 26:
      if (supportsResources) {
        recursivelyInsertClones(
          finishedWork,
          hostParentClone,
          parentViewTransition,
          visitPhase
        );
        break;
      }
    case 27:
      if (supportsSingletons) {
        recursivelyInsertClones(
          finishedWork,
          hostParentClone,
          parentViewTransition,
          visitPhase
        );
        break;
      }
    case 5: {
      let instance = finishedWork.stateNode, clone;
      if (finishedWork.child === null ? (clone = cloneMutableInstance(instance, !0), finishedWork.flags & ContentReset && (resetTextContent(clone), trackHostMutation())) : clone = cloneMutableInstance(instance, !1), flags & Update) {
        let newProps = finishedWork.memoizedProps, oldProps = current3.memoizedProps, type = finishedWork.type;
        commitUpdate(clone, type, oldProps, newProps, finishedWork);
      }
      visitPhase === CLONE_EXIT || visitPhase === CLONE_UNHIDE ? (appendChild(hostParentClone, clone), unhideInstance(clone, finishedWork.memoizedProps), recursivelyInsertClones(
        finishedWork,
        clone,
        null,
        CLONE_APPEARING_PAIR
      ), trackHostMutation()) : (appendChild(hostParentClone, clone), recursivelyInsertClones(finishedWork, clone, null, visitPhase)), parentViewTransition !== null && (parentViewTransition.clones === null ? parentViewTransition.clones = [clone] : parentViewTransition.clones.push(clone));
      break;
    }
    case 6: {
      let textInstance = finishedWork.stateNode;
      if (textInstance === null)
        throw new Error(
          "This should have a text node initialized. This error is likely caused by a bug in React. Please file an issue."
        );
      let clone = cloneMutableTextInstance(textInstance);
      if (flags & Update) {
        let newText = finishedWork.memoizedProps, oldText = current3.memoizedProps;
        commitTextUpdate(clone, newText, oldText), trackHostMutation();
      }
      appendChild(hostParentClone, clone), (visitPhase === CLONE_EXIT || visitPhase === CLONE_UNHIDE) && (unhideTextInstance(clone, finishedWork.memoizedProps), trackHostMutation());
      break;
    }
    case 4:
      break;
    case 22: {
      if (finishedWork.memoizedState !== null)
        current3 !== null && current3.memoizedState === null && (trackEnterViewTransitions2(current3), trackHostMutation());
      else {
        let nextPhase2;
        visitPhase === CLONE_UPDATE && (flags & Visibility) !== NoFlags ? nextPhase2 = CLONE_EXIT : nextPhase2 = visitPhase, recursivelyInsertClones(
          finishedWork,
          hostParentClone,
          parentViewTransition,
          nextPhase2
        );
      }
      break;
    }
    case 30:
      let prevMutationContext = pushMutationContext(), viewTransitionState = finishedWork.stateNode;
      viewTransitionState.clones = null;
      let nextPhase;
      visitPhase === CLONE_EXIT ? nextPhase = CLONE_UNHIDE : nextPhase = visitPhase, recursivelyInsertClones(
        finishedWork,
        hostParentClone,
        viewTransitionState,
        nextPhase
      ), viewTransitionMutationContext && (finishedWork.flags |= Update), visitPhase === CLONE_EXIT ? applyExitViewTransition(finishedWork) : visitPhase === CLONE_APPEARING_PAIR || visitPhase === CLONE_UNHIDE ? applyAppearingPairViewTransition(finishedWork) : visitPhase === CLONE_UPDATE && applyUpdateViewTransition(current3, finishedWork), popMutationContext(prevMutationContext);
      break;
    default: {
      recursivelyInsertClones(
        finishedWork,
        hostParentClone,
        parentViewTransition,
        visitPhase
      );
      break;
    }
  }
}
function insertDestinationClones(root2, finishedWork) {
  if (detectMutationOrInsertClones(finishedWork)) {
    let rootClone = cloneRootViewTransitionContainer(root2.containerInfo);
    root2.gestureClone = rootClone, recursivelyInsertClones(finishedWork, rootClone, null, CLONE_UPDATE);
  } else
    root2.gestureClone = null, cancelRootViewTransitionName(root2.containerInfo);
}
function measureExitViewTransitions(placement) {
  if (placement.tag === 30) {
    let name = placement.memoizedProps.name;
    name != null;
  } else if ((placement.subtreeFlags & ViewTransitionStatic) !== NoFlags) {
    let child = placement.child;
    for (; child !== null; )
      measureExitViewTransitions(child), child = child.sibling;
  }
}
function recursivelyRestoreNew(finishedWork, nearestMountedAncestor) {
  if (((Placement | Update) & finishedWork.subtreeFlags) !== NoFlags) {
    let child = finishedWork.child;
    for (; child !== null; )
      recursivelyRestoreNew(child, nearestMountedAncestor), child = child.sibling;
  }
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 14:
    case 15: {
      finishedWork.alternate === null && finishedWork.flags & Update && commitHookEffectListUnmount(
        3,
        finishedWork,
        nearestMountedAncestor
      );
      break;
    }
  }
}
function recursivelyApplyViewTransitions(parentFiber) {
  let deletions = parentFiber.deletions;
  if (deletions !== null)
    for (let i = 0; i < deletions.length; i++) {
      let childToDelete = deletions[i];
      commitEnterViewTransitions(childToDelete, !0);
    }
  if (parentFiber.alternate === null || (parentFiber.subtreeFlags & MutationMask) !== NoFlags) {
    let child = parentFiber.child;
    for (; child !== null; ) {
      let current3 = child.alternate;
      current3 === null ? (measureExitViewTransitions(child), recursivelyRestoreNew(child, parentFiber)) : applyViewTransitionsOnFiber(child, current3), child = child.sibling;
    }
  } else
    measureNestedViewTransitions(parentFiber, !0);
}
function applyViewTransitionsOnFiber(finishedWork, current3) {
  switch (finishedWork.tag) {
    case 4:
      break;
    case 22: {
      let isHidden = finishedWork.memoizedState !== null, wasHidden = current3.memoizedState !== null;
      isHidden ? wasHidden || commitEnterViewTransitions(current3, !0) : wasHidden ? (measureExitViewTransitions(finishedWork), recursivelyRestoreNew(finishedWork, finishedWork)) : recursivelyApplyViewTransitions(finishedWork);
      break;
    }
    case 30: {
      let prevContextChanged = viewTransitionContextChanged2, prevCancelableChildren = pushViewTransitionCancelableScope();
      viewTransitionContextChanged2 = !1, recursivelyApplyViewTransitions(finishedWork), viewTransitionContextChanged2 && (finishedWork.flags |= Update);
      let inViewport = measureUpdateViewTransition(
        current3,
        finishedWork,
        !0
      );
      if ((finishedWork.flags & Update) === NoFlags || !inViewport)
        prevCancelableChildren === null || (prevCancelableChildren.push.apply(
          prevCancelableChildren,
          viewTransitionCancelableChildren
        ), popViewTransitionCancelableScope(prevCancelableChildren));
      else {
        let props = finishedWork.memoizedProps;
        scheduleGestureTransitionEvent(finishedWork, props.onGestureUpdate), popViewTransitionCancelableScope(prevCancelableChildren);
      }
      (finishedWork.flags & AffectedParentLayout) !== NoFlags ? viewTransitionContextChanged2 = !0 : viewTransitionContextChanged2 = prevContextChanged;
      let viewTransitionState = finishedWork.stateNode;
      viewTransitionState.clones = null;
      break;
    }
    default: {
      recursivelyApplyViewTransitions(finishedWork);
      break;
    }
  }
}
function applyDepartureTransitions(root2, finishedWork) {
  viewTransitionContextChanged2 = !1, pushViewTransitionCancelableScope(), recursivelyApplyViewTransitions(finishedWork);
  let rootClone = root2.gestureClone;
  if (rootClone !== null && (root2.gestureClone = null, removeRootViewTransitionClone(root2.containerInfo, rootClone)), !viewTransitionContextChanged2) {
    let cancelableChildren = viewTransitionCancelableChildren;
    if (cancelableChildren !== null)
      for (let i = 0; i < cancelableChildren.length; i += 3)
        cancelViewTransitionName(
          cancelableChildren[i],
          cancelableChildren[i + 1],
          cancelableChildren[i + 2]
        );
    restoreRootViewTransitionName(root2.containerInfo), cancelRootViewTransitionName(root2.containerInfo);
  }
  popViewTransitionCancelableScope(null);
}
function recursivelyRestoreViewTransitions(parentFiber) {
  let deletions = parentFiber.deletions;
  if (deletions !== null)
    for (let i = 0; i < deletions.length; i++) {
      let childToDelete = deletions[i];
      restoreEnterOrExitViewTransitions(childToDelete);
    }
  if (parentFiber.alternate === null || (parentFiber.subtreeFlags & MutationMask) !== NoFlags) {
    let child = parentFiber.child;
    for (; child !== null; )
      restoreViewTransitionsOnFiber(child), child = child.sibling;
  } else
    restoreNestedViewTransitions(parentFiber);
}
function restoreViewTransitionsOnFiber(finishedWork) {
  let current3 = finishedWork.alternate;
  if (current3 === null) {
    restoreEnterOrExitViewTransitions(finishedWork);
    return;
  }
  let flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 4:
      break;
    case 22: {
      flags & Visibility && (finishedWork.memoizedState !== null ? current3 !== null && current3.memoizedState === null && restoreEnterOrExitViewTransitions(current3) : restoreEnterOrExitViewTransitions(finishedWork));
      break;
    }
    case 30:
      restoreUpdateViewTransitionForGesture(current3, finishedWork), recursivelyRestoreViewTransitions(finishedWork);
      break;
    default: {
      recursivelyRestoreViewTransitions(finishedWork);
      break;
    }
  }
}
function startGestureAnimations(root2, finishedWork) {
  restoreViewTransitionsOnFiber(finishedWork), restoreRootViewTransitionName(root2.containerInfo);
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberAsyncDispatcher.js
function getCacheForType(resourceType) {
  let cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
  return cacheForType === void 0 && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType)), cacheForType;
}
function cacheSignal() {
  return readContext(CacheContext).controller.signal;
}
var DefaultAsyncDispatcher = {
  getCacheForType,
  cacheSignal
};

// ../facebook/react/packages/react-reconciler/src/ReactTestSelectors.js
var COMPONENT_TYPE = 0, HAS_PSEUDO_CLASS_TYPE = 1, ROLE_TYPE = 2, TEST_NAME_TYPE = 3, TEXT_TYPE = 4;
if (typeof Symbol == "function" && Symbol.for) {
  let symbolFor = Symbol.for;
  COMPONENT_TYPE = symbolFor("selector.component"), HAS_PSEUDO_CLASS_TYPE = symbolFor("selector.has_pseudo_class"), ROLE_TYPE = symbolFor("selector.role"), TEST_NAME_TYPE = symbolFor("selector.test_id"), TEXT_TYPE = symbolFor("selector.text");
}

// ../facebook/react/packages/react-reconciler/src/ReactPostPaintCallback.js
var postPaintCallbackScheduled = !1, callbacks = [];
function schedulePostPaintCallback(callback) {
  callbacks.push(callback), postPaintCallbackScheduled || (postPaintCallbackScheduled = !0, requestPostPaintCallback((endTime) => {
    for (let i = 0; i < callbacks.length; i++)
      callbacks[i](endTime);
    postPaintCallbackScheduled = !1, callbacks = [];
  }));
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberWorkLoop.js
var PossiblyWeakMap2 = typeof WeakMap == "function" ? WeakMap : Map, NoContext = (
  /*             */
  0
), BatchedContext = (
  /*               */
  1
), RenderContext = (
  /*         */
  2
), CommitContext = (
  /*         */
  4
), RootInProgress = 0, RootFatalErrored = 1, RootErrored = 2, RootSuspended = 3, RootSuspendedWithDelay = 4, RootSuspendedAtTheShell = 6, RootCompleted = 5, executionContext = NoContext, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = NoLanes, NotSuspended = 0, SuspendedOnError = 1, SuspendedOnData = 2, SuspendedOnImmediate = 3, SuspendedOnInstance = 4, SuspendedOnInstanceAndReadyToContinue = 5, SuspendedOnDeprecatedThrowPromise = 6, SuspendedAndReadyToContinue = 7, SuspendedOnHydration = 8, SuspendedOnAction = 9, workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = !1, workInProgressRootIsPrerendering = !1, workInProgressRootDidAttachPingListener = !1, entangledRenderLanes = NoLanes, workInProgressRootExitStatus = RootInProgress, workInProgressRootSkippedLanes = NoLanes, workInProgressRootInterleavedUpdatedLanes = NoLanes, workInProgressRootRenderPhaseUpdatedLanes = NoLanes, workInProgressRootPingedLanes = NoLanes, workInProgressDeferredLane = NoLane, workInProgressSuspendedRetryLanes = NoLanes, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = !1, didIncludeCommitPhaseUpdate = !1, globalMostRecentFallbackTime = 0, globalMostRecentTransitionTime = 0, FALLBACK_THROTTLE_MS = 300, workInProgressRootRenderTargetTime = 1 / 0, RENDER_TIMEOUT_MS = 500, workInProgressTransitions = null;
function getWorkInProgressTransitions() {
  return workInProgressTransitions;
}
var workInProgressUpdateTask = null, currentPendingTransitionCallbacks = null, currentEndTime = null;
function addTransitionStartCallbackToPendingTransition(transition) {
  !1;
}
function addMarkerProgressCallbackToPendingTransition(markerName, transitions, pendingBoundaries) {
  !1;
}
function addMarkerIncompleteCallbackToPendingTransition(markerName, transitions, aborts) {
  !1;
}
function addMarkerCompleteCallbackToPendingTransition(markerName, transitions) {
  !1;
}
function addTransitionProgressCallbackToPendingTransition(transition, boundaries) {
  !1;
}
function addTransitionCompleteCallbackToPendingTransition(transition) {
  !1;
}
function resetRenderTimer() {
  workInProgressRootRenderTargetTime = now() + RENDER_TIMEOUT_MS;
}
function getRenderTargetTime() {
  return workInProgressRootRenderTargetTime;
}
var legacyErrorBoundariesThatAlreadyFailed = null, IMMEDIATE_COMMIT = 0, ABORTED_VIEW_TRANSITION_COMMIT = 1, DELAYED_PASSIVE_COMMIT = 2, ANIMATION_STARTED_COMMIT = 3, NO_PENDING_EFFECTS = 0, PENDING_MUTATION_PHASE = 1, PENDING_LAYOUT_PHASE = 2, PENDING_AFTER_MUTATION_PHASE = 3, PENDING_SPAWNED_WORK = 4, PENDING_PASSIVE_PHASE = 5, PENDING_GESTURE_MUTATION_PHASE = 6, PENDING_GESTURE_ANIMATION_PHASE = 7, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = NoLanes, pendingEffectsRemainingLanes = NoLanes, pendingEffectsRenderEndTime = -0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, pendingViewTransition = null, pendingViewTransitionEvents = null, pendingTransitionTypes = null, pendingDidIncludeRenderPhaseUpdate = !1, pendingSuspendedCommitReason = null, pendingDelayedCommitReason = IMMEDIATE_COMMIT, pendingSuspendedViewTransitionReason = null, NESTED_UPDATE_LIMIT = 50, nestedUpdateCount = 0, rootWithNestedUpdates = null;
var NO_NESTED_UPDATE = 0, NESTED_UPDATE_SYNC_LANE = 1, NESTED_UPDATE_PHASE_SPAWN = 2, nestedUpdateKind = NO_NESTED_UPDATE;
var nestedPassiveUpdateCount = 0, rootWithPassiveNestedUpdates = null;
function getWorkInProgressRoot() {
  return workInProgressRoot;
}
function getCommittingRoot() {
  return pendingEffectsRoot;
}
function getWorkInProgressRootRenderLanes() {
  return workInProgressRootRenderLanes;
}
function hasPendingCommitEffects() {
  return pendingEffectsStatus !== NO_PENDING_EFFECTS && pendingEffectsStatus !== PENDING_PASSIVE_PHASE;
}
function getRootWithPendingPassiveEffects() {
  return pendingEffectsStatus === PENDING_PASSIVE_PHASE ? pendingEffectsRoot : null;
}
function getPendingPassiveEffectsLanes() {
  return pendingEffectsLanes;
}
function getPendingTransitionTypes() {
  return pendingTransitionTypes;
}
function isWorkLoopSuspendedOnData() {
  return workInProgressSuspendedReason === SuspendedOnData || workInProgressSuspendedReason === SuspendedOnAction;
}
function requestUpdateLane(fiber) {
  let mode = fiber.mode;
  if (!!0 && (mode & 1) === 0)
    return SyncLane;
  if ((executionContext & RenderContext) !== NoContext && workInProgressRootRenderLanes !== NoLanes)
    return pickArbitraryLane(workInProgressRootRenderLanes);
  let transition = requestCurrentTransition();
  if (transition !== null) {
    if (!1)
      throw new Error(
        "Cannot setState on regular state inside a startGestureTransition. Gestures can only update the useOptimistic() hook. There should be no side-effects associated with starting a Gesture until its Action is invoked. Move side-effects to the Action instead."
      );
    return requestTransitionLane(transition);
  }
  let priority = resolveUpdatePriority();
  return priority;
}
function requestRetryLane(fiber) {
  let mode = fiber.mode;
  return !!0 && (mode & 1) === 0 ? SyncLane : claimNextRetryLane();
}
function requestDeferredLane() {
  workInProgressDeferredLane === NoLane && (includesSomeLane(workInProgressRootRenderLanes, OffscreenLane) && !getIsHydrating2() ? workInProgressDeferredLane = OffscreenLane : workInProgressDeferredLane = claimNextTransitionDeferredLane());
  let suspenseHandler = getSuspenseHandler();
  return suspenseHandler !== null && (suspenseHandler.flags |= DidDefer), workInProgressDeferredLane;
}
function scheduleViewTransitionEvent(fiber, callback) {
  if (callback != null) {
    let state = fiber.stateNode, instance = state.ref;
    instance === null && (instance = state.ref = createViewTransitionInstance(
      getViewTransitionName(fiber.memoizedProps, state)
    )), pendingViewTransitionEvents === null && (pendingViewTransitionEvents = []), pendingViewTransitionEvents.push(callback.bind(null, instance));
  }
}
function scheduleGestureTransitionEvent(fiber, callback) {
  if (!1) {
    let applyingGesture = pendingEffectsRoot.pendingGestures;
    if (applyingGesture !== null) {
      let state = fiber.stateNode, instance = state.ref;
      instance === null && (instance = state.ref = createViewTransitionInstance(
        getViewTransitionName(fiber.memoizedProps, state)
      ));
      let timeline = applyingGesture.provider, options = {
        rangeStart: applyingGesture.rangeStart,
        rangeEnd: applyingGesture.rangeEnd
      };
      pendingViewTransitionEvents === null && (pendingViewTransitionEvents = []), pendingViewTransitionEvents.push(
        callback.bind(null, timeline, options, instance)
      );
    }
  }
}
function peekDeferredLane() {
  return workInProgressDeferredLane;
}
function scheduleUpdateOnFiber2(root2, fiber, lane) {
  if (
    // Suspended render phase
    (root2 === workInProgressRoot && (workInProgressSuspendedReason === SuspendedOnData || workInProgressSuspendedReason === SuspendedOnAction) || // Suspended commit phase
    root2.cancelPendingCommit !== null) && (prepareFreshStack(root2, NoLanes), markRootSuspended2(
      root2,
      workInProgressRootRenderLanes,
      workInProgressDeferredLane,
      !1
    )), markRootUpdated2(root2, lane), (executionContext & RenderContext) !== NoContext && root2 === workInProgressRoot
  )
    workInProgressRootRenderPhaseUpdatedLanes = mergeLanes(
      workInProgressRootRenderPhaseUpdatedLanes,
      lane
    );
  else {
    if (!1, !1) {
      let transition = ReactSharedInternalsClient_default.T;
      transition !== null && transition.name != null && (transition.startTime === -1 && (transition.startTime = now()), addTransitionToLanesMap(root2, transition, lane));
    }
    root2 === workInProgressRoot && ((executionContext & RenderContext) === NoContext && (workInProgressRootInterleavedUpdatedLanes = mergeLanes(
      workInProgressRootInterleavedUpdatedLanes,
      lane
    )), workInProgressRootExitStatus === RootSuspendedWithDelay && markRootSuspended2(
      root2,
      workInProgressRootRenderLanes,
      workInProgressDeferredLane,
      !1
    )), ensureRootIsScheduled(root2), lane === SyncLane && executionContext === NoContext && !!0 && (fiber.mode & 1) === 0 && (resetRenderTimer(), flushSyncWorkOnLegacyRootsOnly());
  }
}
function scheduleInitialHydrationOnRoot(root2, lane) {
  let current3 = root2.current;
  current3.lanes = lane, markRootUpdated2(root2, lane), ensureRootIsScheduled(root2);
}
function isUnsafeClassRenderPhaseUpdate(fiber) {
  return (executionContext & RenderContext) !== NoContext;
}
function performWorkOnRoot(root2, lanes, forceSync) {
  if ((executionContext & (RenderContext | CommitContext)) !== NoContext)
    throw new Error("Should not already be working.");
  if (!1) {
    let yieldedFiber = workInProgress, yieldEndTime = now();
    switch (yieldReason) {
      case SuspendedOnImmediate:
      case SuspendedOnData:
        logSuspendedYieldTime(yieldStartTime, yieldEndTime, yieldedFiber);
        break;
      case SuspendedOnAction:
        logActionYieldTime(yieldStartTime, yieldEndTime, yieldedFiber);
        break;
      default:
        logYieldTime(yieldStartTime, yieldEndTime);
    }
  }
  let shouldTimeSlice = !forceSync && !includesBlockingLane(lanes) && !includesExpiredLane(root2, lanes) || // If we're prerendering, then we should use the concurrent work loop
  // even if the lanes are synchronous, so that prerendering never blocks
  // the main thread.
  // TODO: We should consider doing this whenever a sync lane is suspended,
  // even for regular pings.
  checkIfRootIsPrerendering(root2, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root2, lanes) : renderRootSync(root2, lanes, !0), renderWasConcurrent = shouldTimeSlice;
  do {
    if (exitStatus === RootInProgress) {
      workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended2(root2, lanes, NoLane, !1), !1;
      break;
    } else {
      let renderEndTime = 0;
      !1;
      let finishedWork = root2.current.alternate;
      if (renderWasConcurrent && !isRenderConsistentWithExternalStores(finishedWork)) {
        !1, exitStatus = renderRootSync(root2, lanes, !1), renderWasConcurrent = !1;
        continue;
      }
      if (exitStatus === RootErrored) {
        let lanesThatJustErrored = lanes, errorRetryLanes = getLanesToRetrySynchronouslyOnError(
          root2,
          lanesThatJustErrored
        );
        if (errorRetryLanes !== NoLanes) {
          if (!1, lanes = errorRetryLanes, exitStatus = recoverFromConcurrentError(
            root2,
            lanesThatJustErrored,
            errorRetryLanes
          ), renderWasConcurrent = !1, exitStatus !== RootErrored)
            continue;
          !1;
        }
      }
      if (exitStatus === RootFatalErrored) {
        !1, prepareFreshStack(root2, NoLanes), markRootSuspended2(root2, lanes, NoLane, !0);
        break;
      }
      finishConcurrentRender(
        root2,
        exitStatus,
        finishedWork,
        lanes,
        renderEndTime
      );
    }
    break;
  } while (!0);
  ensureRootIsScheduled(root2);
}
function recoverFromConcurrentError(root2, originallyAttemptedLanes, errorRetryLanes) {
  let errorsFromFirstAttempt = workInProgressRootConcurrentErrors, wasRootDehydrated = supportsHydration && isRootDehydrated(root2);
  if (wasRootDehydrated) {
    let rootWorkInProgress = prepareFreshStack(root2, errorRetryLanes);
    rootWorkInProgress.flags |= ForceClientRender;
  }
  let exitStatus = renderRootSync(root2, errorRetryLanes, !1);
  if (exitStatus !== RootErrored && exitStatus !== RootSuspendedAtTheShell) {
    if (workInProgressRootDidAttachPingListener && !wasRootDehydrated)
      return root2.errorRecoveryDisabledLanes = mergeLanes(
        root2.errorRecoveryDisabledLanes,
        originallyAttemptedLanes
      ), workInProgressRootInterleavedUpdatedLanes |= originallyAttemptedLanes, RootSuspendedWithDelay;
    let errorsFromSecondAttempt = workInProgressRootRecoverableErrors;
    workInProgressRootRecoverableErrors = errorsFromFirstAttempt, errorsFromSecondAttempt !== null && queueRecoverableErrors(errorsFromSecondAttempt);
  }
  return exitStatus;
}
function queueRecoverableErrors(errors) {
  workInProgressRootRecoverableErrors === null ? workInProgressRootRecoverableErrors = errors : workInProgressRootRecoverableErrors.push.apply(
    workInProgressRootRecoverableErrors,
    errors
  );
}
function finishConcurrentRender(root2, exitStatus, finishedWork, lanes, renderEndTime) {
  switch (exitStatus) {
    case RootInProgress:
    case RootFatalErrored:
      throw new Error("Root did not complete. This is a bug in React.");
    case RootSuspendedWithDelay:
      if (!includesOnlyTransitions(lanes) && !includesOnlyRetries(lanes))
        break;
    // Fallthrough
    case RootSuspendedAtTheShell: {
      !1, markRootSuspended2(
        root2,
        lanes,
        workInProgressDeferredLane,
        !workInProgressRootDidSkipSuspendedSiblings
      );
      return;
    }
    case RootErrored: {
      workInProgressRootRecoverableErrors = null;
      break;
    }
    case RootSuspended:
    case RootCompleted:
      break;
    default:
      throw new Error("Unknown root exit status.");
  }
  if (shouldForceFlushFallbacksInDEV())
    completeRoot(
      root2,
      finishedWork,
      lanes,
      workInProgressRootRecoverableErrors,
      workInProgressTransitions,
      workInProgressRootDidIncludeRecursiveRenderUpdate,
      workInProgressDeferredLane,
      workInProgressRootInterleavedUpdatedLanes,
      workInProgressSuspendedRetryLanes,
      workInProgressRootDidSkipSuspendedSiblings,
      exitStatus,
      null,
      null,
      renderStartTime,
      renderEndTime
    );
  else {
    if (includesOnlyRetries(lanes) && !0) {
      let msUntilTimeout = globalMostRecentFallbackTime + FALLBACK_THROTTLE_MS - now();
      if (msUntilTimeout > 10) {
        if (markRootSuspended2(
          root2,
          lanes,
          workInProgressDeferredLane,
          !workInProgressRootDidSkipSuspendedSiblings
        ), getNextLanes(root2, NoLanes, !0) !== NoLanes)
          return;
        pendingEffectsLanes = lanes, root2.timeoutHandle = scheduleTimeout(
          completeRootWhenReady.bind(
            null,
            root2,
            finishedWork,
            workInProgressRootRecoverableErrors,
            workInProgressTransitions,
            workInProgressRootDidIncludeRecursiveRenderUpdate,
            lanes,
            workInProgressDeferredLane,
            workInProgressRootInterleavedUpdatedLanes,
            workInProgressSuspendedRetryLanes,
            workInProgressRootDidSkipSuspendedSiblings,
            exitStatus,
            "Throttled",
            renderStartTime,
            renderEndTime
          ),
          msUntilTimeout
        );
        return;
      }
    }
    completeRootWhenReady(
      root2,
      finishedWork,
      workInProgressRootRecoverableErrors,
      workInProgressTransitions,
      workInProgressRootDidIncludeRecursiveRenderUpdate,
      lanes,
      workInProgressDeferredLane,
      workInProgressRootInterleavedUpdatedLanes,
      workInProgressSuspendedRetryLanes,
      workInProgressRootDidSkipSuspendedSiblings,
      exitStatus,
      null,
      renderStartTime,
      renderEndTime
    );
  }
}
function completeRootWhenReady(root2, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
  root2.timeoutHandle = noTimeout;
  let BothVisibilityAndMaySuspendCommit = Visibility | MaySuspendCommit, subtreeFlags = finishedWork.subtreeFlags, isViewTransitionEligible = includesOnlyViewTransitionEligibleLanes(lanes), isGestureTransition = !1, maySuspendCommit2 = subtreeFlags & ShouldSuspendCommit || (subtreeFlags & BothVisibilityAndMaySuspendCommit) === BothVisibilityAndMaySuspendCommit, suspendedState = null;
  if (isViewTransitionEligible || maySuspendCommit2 || isGestureTransition) {
    suspendedState = startSuspendingCommit(), accumulateSuspenseyCommit(finishedWork, lanes, suspendedState), (isViewTransitionEligible || isGestureTransition && root2.pendingGestures !== null && // If this gesture already has a View Transition running then we don't
    // have to wait on that one before proceeding. We may hold the commit
    // on the gesture committing later on in completeRoot.
    root2.pendingGestures.running === null) && suspendOnActiveViewTransition(suspendedState, root2.containerInfo);
    let timeoutOffset = includesOnlyRetries(lanes) ? globalMostRecentFallbackTime - now() : includesOnlyTransitions(lanes) ? globalMostRecentTransitionTime - now() : 0, schedulePendingCommit = waitForCommitToBeReady(
      suspendedState,
      timeoutOffset
    );
    if (schedulePendingCommit !== null) {
      pendingEffectsLanes = lanes, root2.cancelPendingCommit = schedulePendingCommit(
        completeRoot.bind(
          null,
          root2,
          finishedWork,
          lanes,
          recoverableErrors,
          transitions,
          didIncludeRenderPhaseUpdate,
          spawnedLane,
          updatedLanes,
          suspendedRetryLanes,
          didSkipSuspendedSiblings,
          exitStatus,
          suspendedState,
          null,
          completedRenderStartTime,
          completedRenderEndTime
        )
      ), markRootSuspended2(root2, lanes, spawnedLane, !didSkipSuspendedSiblings);
      return;
    }
  }
  completeRoot(
    root2,
    finishedWork,
    lanes,
    recoverableErrors,
    transitions,
    didIncludeRenderPhaseUpdate,
    spawnedLane,
    updatedLanes,
    suspendedRetryLanes,
    didSkipSuspendedSiblings,
    exitStatus,
    suspendedState,
    suspendedCommitReason,
    completedRenderStartTime,
    completedRenderEndTime
  );
}
function isRenderConsistentWithExternalStores(finishedWork) {
  let node = finishedWork;
  for (; ; ) {
    let tag = node.tag;
    if ((tag === 0 || tag === 11 || tag === 15) && node.flags & StoreConsistency) {
      let updateQueue = node.updateQueue;
      if (updateQueue !== null) {
        let checks = updateQueue.stores;
        if (checks !== null)
          for (let i = 0; i < checks.length; i++) {
            let check = checks[i], getSnapshot = check.getSnapshot, renderedValue = check.value;
            try {
              if (!objectIs_default(getSnapshot(), renderedValue))
                return !1;
            } catch {
              return !1;
            }
          }
      }
    }
    let child = node.child;
    if (node.subtreeFlags & StoreConsistency && child !== null) {
      child.return = node, node = child;
      continue;
    }
    if (node === finishedWork)
      return !0;
    for (; node.sibling === null; ) {
      if (node.return === null || node.return === finishedWork)
        return !0;
      node = node.return;
    }
    node.sibling.return = node.return, node = node.sibling;
  }
  return !0;
}
function markRootUpdated2(root2, updatedLanes) {
  markRootUpdated(root2, updatedLanes), !1;
}
function markRootPinged2(root2, pingedLanes) {
  markRootPinged(root2, pingedLanes), !1;
}
function markRootSuspended2(root2, suspendedLanes, spawnedLane, didAttemptEntireTree) {
  suspendedLanes = getEntangledLanes(root2, suspendedLanes), suspendedLanes = removeLanes(suspendedLanes, workInProgressRootPingedLanes), suspendedLanes = removeLanes(
    suspendedLanes,
    workInProgressRootInterleavedUpdatedLanes
  ), markRootSuspended(root2, suspendedLanes, spawnedLane, didAttemptEntireTree);
}
function flushRoot(root2, lanes) {
  lanes !== NoLanes && (upgradePendingLanesToSync(root2, lanes), ensureRootIsScheduled(root2), (executionContext & (RenderContext | CommitContext)) === NoContext && (resetRenderTimer(), flushSyncWorkOnAllRoots()));
}
function getExecutionContext() {
  return executionContext;
}
function batchedUpdates(fn, a) {
  if (!0)
    return fn(a);
  {
    let prevExecutionContext = executionContext;
    executionContext |= BatchedContext;
    try {
      return fn(a);
    } finally {
      executionContext = prevExecutionContext, executionContext === NoContext && (resetRenderTimer(), flushSyncWorkOnLegacyRootsOnly());
    }
  }
}
function flushSyncWork() {
  return (executionContext & (RenderContext | CommitContext)) === NoContext ? (flushSyncWorkOnAllRoots(), !1) : !0;
}
function isAlreadyRendering() {
  return (executionContext & (RenderContext | CommitContext)) !== NoContext;
}
function isInvalidExecutionContextForEventFunction() {
  return (executionContext & RenderContext) !== NoContext;
}
function setEntangledRenderLanes(newEntangledRenderLanes) {
  entangledRenderLanes = newEntangledRenderLanes;
}
function getEntangledRenderLanes() {
  return entangledRenderLanes;
}
function resetWorkInProgressStack() {
  if (workInProgress === null) return;
  let interruptedWork;
  for (workInProgressSuspendedReason === NotSuspended ? interruptedWork = workInProgress.return : (resetSuspendedWorkLoopOnUnwind(workInProgress), interruptedWork = workInProgress); interruptedWork !== null; ) {
    let current3 = interruptedWork.alternate;
    unwindInterruptedWork(
      current3,
      interruptedWork,
      workInProgressRootRenderLanes
    ), interruptedWork = interruptedWork.return;
  }
  workInProgress = null;
}
function finalizeRender(lanes, finalizationTime) {
  !1;
}
function prepareFreshStack(root2, lanes) {
  if (!1) {
    markAllLanesInOrder();
    let previousRenderStartTime = renderStartTime;
    recordRenderTime(), workInProgressRootRenderLanes !== NoLanes && previousRenderStartTime > 0 && (setCurrentTrackFromLanes(workInProgressRootRenderLanes), workInProgressRootExitStatus === RootSuspended || workInProgressRootExitStatus === RootSuspendedWithDelay ? logSuspendedRenderPhase(
      previousRenderStartTime,
      renderStartTime,
      lanes,
      workInProgressUpdateTask
    ) : logInterruptedRenderPhase(
      previousRenderStartTime,
      renderStartTime,
      lanes,
      workInProgressUpdateTask
    ), finalizeRender(workInProgressRootRenderLanes, renderStartTime));
    let previousUpdateTask = workInProgressUpdateTask;
    if (workInProgressUpdateTask = null, isGestureRender(lanes)) {
      workInProgressUpdateTask = gestureUpdateTask;
      let clampedUpdateTime = gestureUpdateTime >= 0 && gestureUpdateTime < gestureClampTime ? gestureClampTime : gestureUpdateTime, clampedEventTime = gestureEventTime >= 0 && gestureEventTime < gestureClampTime ? gestureClampTime : gestureEventTime, clampedRenderStartTime = (
        // Clamp the suspended time to the first event/update.
        clampedEventTime >= 0 ? clampedEventTime : clampedUpdateTime >= 0 ? clampedUpdateTime : renderStartTime
      );
      gestureSuspendedTime >= 0 ? (setCurrentTrackFromLanes(GestureLane), logSuspendedWithDelayPhase(
        gestureSuspendedTime,
        clampedRenderStartTime,
        lanes,
        workInProgressUpdateTask
      )) : isGestureRender(animatingLanes) && (setCurrentTrackFromLanes(GestureLane), logAnimatingPhase(
        gestureClampTime,
        clampedRenderStartTime,
        animatingTask
      )), logGestureStart(
        clampedUpdateTime,
        clampedEventTime,
        gestureEventType,
        gestureEventRepeatTime > 0,
        gestureUpdateType === PINGED_UPDATE,
        renderStartTime,
        gestureUpdateTask,
        gestureUpdateMethodName,
        gestureUpdateComponentName
      ), clearGestureTimers();
    } else if (includesBlockingLane(lanes)) {
      workInProgressUpdateTask = blockingUpdateTask;
      let clampedUpdateTime = blockingUpdateTime >= 0 && blockingUpdateTime < blockingClampTime ? blockingClampTime : blockingUpdateTime, clampedEventTime = blockingEventTime >= 0 && blockingEventTime < blockingClampTime ? blockingClampTime : blockingEventTime, clampedRenderStartTime = (
        // Clamp the suspended time to the first event/update.
        clampedEventTime >= 0 ? clampedEventTime : clampedUpdateTime >= 0 ? clampedUpdateTime : renderStartTime
      );
      blockingSuspendedTime >= 0 ? (setCurrentTrackFromLanes(SyncLane), logSuspendedWithDelayPhase(
        blockingSuspendedTime,
        clampedRenderStartTime,
        lanes,
        previousUpdateTask
      )) : !isGestureRender(animatingLanes) && includesBlockingLane(animatingLanes) && (setCurrentTrackFromLanes(SyncLane), logAnimatingPhase(
        blockingClampTime,
        clampedRenderStartTime,
        animatingTask
      )), logBlockingStart(
        clampedUpdateTime,
        clampedEventTime,
        blockingEventType,
        blockingEventRepeatTime > 0,
        blockingUpdateType === SPAWNED_UPDATE,
        blockingUpdateType === PINGED_UPDATE,
        renderStartTime,
        lanes,
        blockingUpdateTask,
        blockingUpdateMethodName,
        blockingUpdateComponentName
      ), clearBlockingTimers();
    }
    if (includesTransitionLane(lanes)) {
      workInProgressUpdateTask = transitionUpdateTask;
      let clampedStartTime = transitionStartTime >= 0 && transitionStartTime < transitionClampTime ? transitionClampTime : transitionStartTime, clampedUpdateTime = transitionUpdateTime >= 0 && transitionUpdateTime < transitionClampTime ? transitionClampTime : transitionUpdateTime, clampedEventTime = transitionEventTime >= 0 && transitionEventTime < transitionClampTime ? transitionClampTime : transitionEventTime, clampedRenderStartTime = (
        // Clamp the suspended time to the first event/update.
        clampedEventTime >= 0 ? clampedEventTime : clampedUpdateTime >= 0 ? clampedUpdateTime : renderStartTime
      );
      transitionSuspendedTime >= 0 ? (setCurrentTrackFromLanes(SomeTransitionLane), logSuspendedWithDelayPhase(
        transitionSuspendedTime,
        clampedRenderStartTime,
        lanes,
        workInProgressUpdateTask
      )) : includesTransitionLane(animatingLanes) && (setCurrentTrackFromLanes(SomeTransitionLane), logAnimatingPhase(
        transitionClampTime,
        clampedRenderStartTime,
        animatingTask
      )), logTransitionStart(
        clampedStartTime,
        clampedUpdateTime,
        clampedEventTime,
        transitionEventType,
        transitionEventRepeatTime > 0,
        transitionUpdateType === PINGED_UPDATE,
        renderStartTime,
        transitionUpdateTask,
        transitionUpdateMethodName,
        transitionUpdateComponentName
      ), clearTransitionTimers();
    }
    includesRetryLane(lanes) && includesRetryLane(animatingLanes) && (setCurrentTrackFromLanes(SomeRetryLane), logAnimatingPhase(retryClampTime, renderStartTime, animatingTask)), includesIdleGroupLanes(lanes) && includesIdleGroupLanes(animatingLanes) && (setCurrentTrackFromLanes(IdleLane), logAnimatingPhase(idleClampTime, renderStartTime, animatingTask));
  }
  let timeoutHandle = root2.timeoutHandle;
  timeoutHandle !== noTimeout && (root2.timeoutHandle = noTimeout, cancelTimeout(timeoutHandle));
  let cancelPendingCommit = root2.cancelPendingCommit;
  cancelPendingCommit !== null && (root2.cancelPendingCommit = null, cancelPendingCommit()), pendingEffectsLanes = NoLanes, resetWorkInProgressStack(), workInProgressRoot = root2;
  let rootWorkInProgress = createWorkInProgress(root2.current, null);
  return workInProgress = rootWorkInProgress, workInProgressRootRenderLanes = lanes, workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = !1, workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root2, lanes), workInProgressRootDidAttachPingListener = !1, workInProgressRootExitStatus = RootInProgress, workInProgressRootSkippedLanes = NoLanes, workInProgressRootInterleavedUpdatedLanes = NoLanes, workInProgressRootRenderPhaseUpdatedLanes = NoLanes, workInProgressRootPingedLanes = NoLanes, workInProgressDeferredLane = NoLane, workInProgressSuspendedRetryLanes = NoLanes, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = !1, entangledRenderLanes = getEntangledLanes(root2, lanes), finishQueueingConcurrentUpdates(), rootWorkInProgress;
}
function resetSuspendedWorkLoopOnUnwind(fiber) {
  resetContextDependencies(), resetHooksOnUnwind(fiber), resetChildReconcilerOnUnwind();
}
function handleThrow(root2, thrownValue) {
  resetHooksAfterThrow(), thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = SuspendedOnImmediate) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = SuspendedOnInstance) : thrownValue === SelectiveHydrationException ? workInProgressSuspendedReason = SuspendedOnHydration : workInProgressSuspendedReason = thrownValue !== null && typeof thrownValue == "object" && typeof thrownValue.then == "function" ? (
    // A wakeable object was thrown by a legacy Suspense implementation.
    // This has slightly different behavior than suspending with `use`.
    SuspendedOnDeprecatedThrowPromise
  ) : (
    // This is a regular error. If something earlier in the component already
    // suspended, we must clear the thenable state to unblock the work loop.
    SuspendedOnError
  ), workInProgressThrownValue = thrownValue;
  let erroredWork = workInProgress;
  if (erroredWork === null) {
    workInProgressRootExitStatus = RootFatalErrored, logUncaughtError(
      root2,
      createCapturedValueAtFiber(thrownValue, root2.current)
    );
    return;
  }
  if (!1, !1)
    switch (markComponentRenderStopped(), workInProgressSuspendedReason) {
      case SuspendedOnError: {
        markComponentErrored(
          erroredWork,
          thrownValue,
          workInProgressRootRenderLanes
        );
        break;
      }
      case SuspendedOnData:
      case SuspendedOnAction:
      case SuspendedOnImmediate:
      case SuspendedOnDeprecatedThrowPromise:
      case SuspendedAndReadyToContinue: {
        markComponentSuspended(
          erroredWork,
          thrownValue,
          workInProgressRootRenderLanes
        );
        break;
      }
      case SuspendedOnInstance:
        break;
      case SuspendedOnHydration:
        break;
    }
}
function shouldRemainOnPreviousScreen() {
  let handler = getSuspenseHandler();
  return handler === null ? !0 : includesOnlyTransitions(workInProgressRootRenderLanes) ? getShellBoundary() === null : includesOnlyRetries(workInProgressRootRenderLanes) || // In this context, an OffscreenLane counts as a Retry
  // TODO: It's become increasingly clear that Retries and Offscreen are
  // deeply connected. They probably can be unified further.
  includesSomeLane(workInProgressRootRenderLanes, OffscreenLane) ? handler === getShellBoundary() : !1;
}
function pushDispatcher(container) {
  let prevDispatcher = ReactSharedInternalsClient_default.H;
  return ReactSharedInternalsClient_default.H = ContextOnlyDispatcher, prevDispatcher === null ? ContextOnlyDispatcher : prevDispatcher;
}
function popDispatcher(prevDispatcher) {
  ReactSharedInternalsClient_default.H = prevDispatcher;
}
function pushAsyncDispatcher() {
  let prevAsyncDispatcher = ReactSharedInternalsClient_default.A;
  return ReactSharedInternalsClient_default.A = DefaultAsyncDispatcher, prevAsyncDispatcher;
}
function popAsyncDispatcher(prevAsyncDispatcher) {
  ReactSharedInternalsClient_default.A = prevAsyncDispatcher;
}
function markTransitionStarted() {
  globalMostRecentTransitionTime = now();
}
function markCommitTimeOfFallback() {
  globalMostRecentFallbackTime = now();
}
function markSkippedUpdateLanes(lane) {
  workInProgressRootSkippedLanes = mergeLanes(
    lane,
    workInProgressRootSkippedLanes
  );
}
function renderDidSuspend() {
  workInProgressRootExitStatus === RootInProgress && (workInProgressRootExitStatus = RootSuspended);
}
function renderDidSuspendDelayIfPossible() {
  workInProgressRootExitStatus = RootSuspendedWithDelay, !workInProgressRootDidSkipSuspendedSiblings && // Check if the root will be blocked from committing.
  // TODO: Consider aligning this better with the rest of the logic. Maybe
  // we should only set the exit status to RootSuspendedWithDelay if this
  // condition is true? And remove the equivalent checks elsewhere.
  (includesOnlyTransitions(workInProgressRootRenderLanes) || getSuspenseHandler() === null) && (workInProgressRootIsPrerendering = !0), (includesNonIdleWork(workInProgressRootSkippedLanes) || includesNonIdleWork(workInProgressRootInterleavedUpdatedLanes)) && workInProgressRoot !== null && markRootSuspended2(
    workInProgressRoot,
    workInProgressRootRenderLanes,
    workInProgressDeferredLane,
    !1
  );
}
function renderDidError() {
  workInProgressRootExitStatus !== RootSuspendedWithDelay && (workInProgressRootExitStatus = RootErrored);
}
function queueConcurrentError(error) {
  workInProgressRootConcurrentErrors === null ? workInProgressRootConcurrentErrors = [error] : workInProgressRootConcurrentErrors.push(error);
}
function renderHasNotSuspendedYet() {
  return workInProgressRootExitStatus === RootInProgress;
}
function renderRootSync(root2, lanes, shouldYieldForPrerendering) {
  let prevExecutionContext = executionContext;
  executionContext |= RenderContext;
  let prevDispatcher = pushDispatcher(root2.containerInfo), prevAsyncDispatcher = pushAsyncDispatcher();
  if (workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes) {
    if (!1) {
      let memoizedUpdaters = root2.memoizedUpdaters;
      memoizedUpdaters.size > 0 && (restorePendingUpdaters(root2, workInProgressRootRenderLanes), memoizedUpdaters.clear()), movePendingFibersToMemoized(root2, lanes);
    }
    workInProgressTransitions = getTransitionsForLanes(root2, lanes), prepareFreshStack(root2, lanes);
  }
  !1;
  let didSuspendInShell = !1, exitStatus = workInProgressRootExitStatus;
  outer: do
    try {
      if (workInProgressSuspendedReason !== NotSuspended && workInProgress !== null) {
        let unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
        switch (workInProgressSuspendedReason) {
          case SuspendedOnHydration: {
            resetWorkInProgressStack(), exitStatus = RootSuspendedAtTheShell;
            break outer;
          }
          case SuspendedOnImmediate:
          case SuspendedOnData:
          case SuspendedOnAction:
          case SuspendedOnDeprecatedThrowPromise: {
            getSuspenseHandler() === null && (didSuspendInShell = !0);
            let reason = workInProgressSuspendedReason;
            if (workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason), shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
              exitStatus = RootInProgress;
              break outer;
            }
            break;
          }
          default: {
            let reason = workInProgressSuspendedReason;
            workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
            break;
          }
        }
      }
      workLoopSync(), exitStatus = workInProgressRootExitStatus;
      break;
    } catch (thrownValue) {
      handleThrow(root2, thrownValue);
    }
  while (!0);
  return didSuspendInShell && root2.shellSuspendCounter++, resetContextDependencies(), executionContext = prevExecutionContext, popDispatcher(prevDispatcher), popAsyncDispatcher(prevAsyncDispatcher), !1, workInProgress !== null || (workInProgressRoot = null, workInProgressRootRenderLanes = NoLanes, finishQueueingConcurrentUpdates()), exitStatus;
}
function workLoopSync() {
  for (; workInProgress !== null; )
    performUnitOfWork(workInProgress);
}
function renderRootConcurrent(root2, lanes) {
  let prevExecutionContext = executionContext;
  executionContext |= RenderContext;
  let prevDispatcher = pushDispatcher(root2.containerInfo), prevAsyncDispatcher = pushAsyncDispatcher();
  if (workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes) {
    if (!1) {
      let memoizedUpdaters = root2.memoizedUpdaters;
      memoizedUpdaters.size > 0 && (restorePendingUpdaters(root2, workInProgressRootRenderLanes), memoizedUpdaters.clear()), movePendingFibersToMemoized(root2, lanes);
    }
    workInProgressTransitions = getTransitionsForLanes(root2, lanes), resetRenderTimer(), prepareFreshStack(root2, lanes);
  } else
    workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root2, lanes);
  !1;
  outer: do
    try {
      if (workInProgressSuspendedReason !== NotSuspended && workInProgress !== null) {
        let unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
        resumeOrUnwind: switch (workInProgressSuspendedReason) {
          case SuspendedOnError: {
            workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, throwAndUnwindWorkLoop(
              root2,
              unitOfWork,
              thrownValue,
              SuspendedOnError
            );
            break;
          }
          case SuspendedOnData:
          case SuspendedOnAction: {
            let thenable = thrownValue;
            if (isThenableResolved(thenable)) {
              workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, replaySuspendedUnitOfWork(unitOfWork);
              break;
            }
            let onResolution = () => {
              (workInProgressSuspendedReason === SuspendedOnData || workInProgressSuspendedReason === SuspendedOnAction) && workInProgressRoot === root2 && (workInProgressSuspendedReason = SuspendedAndReadyToContinue), ensureRootIsScheduled(root2);
            };
            thenable.then(onResolution, onResolution);
            break outer;
          }
          case SuspendedOnImmediate: {
            workInProgressSuspendedReason = SuspendedAndReadyToContinue;
            break outer;
          }
          case SuspendedOnInstance: {
            workInProgressSuspendedReason = SuspendedOnInstanceAndReadyToContinue;
            break outer;
          }
          case SuspendedAndReadyToContinue: {
            isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, replaySuspendedUnitOfWork(unitOfWork)) : (workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, throwAndUnwindWorkLoop(
              root2,
              unitOfWork,
              thrownValue,
              SuspendedAndReadyToContinue
            ));
            break;
          }
          case SuspendedOnInstanceAndReadyToContinue: {
            let resource = null;
            switch (workInProgress.tag) {
              case 26:
                resource = workInProgress.memoizedState;
              // intentional fallthrough
              case 5:
              case 27: {
                let hostFiber = workInProgress, type = hostFiber.type, props = hostFiber.pendingProps;
                if (resource ? preloadResource(resource) : preloadInstance(hostFiber.stateNode, type, props)) {
                  workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null;
                  let sibling = hostFiber.sibling;
                  if (sibling !== null)
                    workInProgress = sibling;
                  else {
                    let returnFiber = hostFiber.return;
                    returnFiber !== null ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
                  }
                  break resumeOrUnwind;
                }
                break;
              }
              default:
                break;
            }
            workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, throwAndUnwindWorkLoop(
              root2,
              unitOfWork,
              thrownValue,
              SuspendedOnInstanceAndReadyToContinue
            );
            break;
          }
          case SuspendedOnDeprecatedThrowPromise: {
            workInProgressSuspendedReason = NotSuspended, workInProgressThrownValue = null, throwAndUnwindWorkLoop(
              root2,
              unitOfWork,
              thrownValue,
              SuspendedOnDeprecatedThrowPromise
            );
            break;
          }
          case SuspendedOnHydration: {
            resetWorkInProgressStack(), workInProgressRootExitStatus = RootSuspendedAtTheShell;
            break outer;
          }
          default:
            throw new Error(
              "Unexpected SuspendedReason. This is a bug in React."
            );
        }
      }
      workLoopConcurrentByScheduler();
      break;
    } catch (thrownValue) {
      handleThrow(root2, thrownValue);
    }
  while (!0);
  return resetContextDependencies(), popDispatcher(prevDispatcher), popAsyncDispatcher(prevAsyncDispatcher), executionContext = prevExecutionContext, workInProgress !== null ? (!1, RootInProgress) : (!1, workInProgressRoot = null, workInProgressRootRenderLanes = NoLanes, finishQueueingConcurrentUpdates(), workInProgressRootExitStatus);
}
function workLoopConcurrent(nonIdle) {
  if (workInProgress !== null) {
    let yieldAfter = now() + (nonIdle ? 25 : 5);
    do
      performUnitOfWork(workInProgress);
    while (workInProgress !== null && now() < yieldAfter);
  }
}
function workLoopConcurrentByScheduler() {
  for (; workInProgress !== null && !shouldYield(); )
    performUnitOfWork(workInProgress);
}
function performUnitOfWork(unitOfWork) {
  let current3 = unitOfWork.alternate, next;
  next = beginWork(current3, unitOfWork, entangledRenderLanes), unitOfWork.memoizedProps = unitOfWork.pendingProps, next === null ? completeUnitOfWork(unitOfWork) : workInProgress = next;
}
function replaySuspendedUnitOfWork(unitOfWork) {
  let next;
  next = replayBeginWork(unitOfWork), unitOfWork.memoizedProps = unitOfWork.pendingProps, next === null ? completeUnitOfWork(unitOfWork) : workInProgress = next;
}
function replayBeginWork(unitOfWork) {
  let current3 = unitOfWork.alternate, next, isProfilingMode = !1;
  switch (isProfilingMode && startProfilerTimer(unitOfWork), unitOfWork.tag) {
    case 15:
    case 0: {
      let Component = unitOfWork.type, context;
      if (!!0) {
        let unmaskedContext = getUnmaskedContext(unitOfWork, Component, !0);
        context = getMaskedContext(unitOfWork, unmaskedContext);
      }
      next = replayFunctionComponent(
        current3,
        unitOfWork,
        unitOfWork.pendingProps,
        Component,
        context,
        workInProgressRootRenderLanes
      );
      break;
    }
    case 11: {
      let Component = unitOfWork.type.render;
      next = replayFunctionComponent(
        current3,
        unitOfWork,
        unitOfWork.pendingProps,
        Component,
        unitOfWork.ref,
        workInProgressRootRenderLanes
      );
      break;
    }
    case 5:
      resetHooksOnUnwind(unitOfWork), popHydrationStateOnInterruptedWork(unitOfWork);
    default: {
      unwindInterruptedWork(current3, unitOfWork, workInProgressRootRenderLanes), unitOfWork = workInProgress = resetWorkInProgress(
        unitOfWork,
        entangledRenderLanes
      ), next = beginWork(current3, unitOfWork, entangledRenderLanes);
      break;
    }
  }
  return isProfilingMode && stopProfilerTimerIfRunningAndRecordDuration(unitOfWork), next;
}
function throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, suspendedReason) {
  resetSuspendedWorkLoopOnUnwind(unitOfWork);
  let returnFiber = unitOfWork.return;
  try {
    if (throwException(
      root2,
      returnFiber,
      unitOfWork,
      thrownValue,
      workInProgressRootRenderLanes
    )) {
      panicOnRootError(root2, thrownValue);
      return;
    }
  } catch (error) {
    if (returnFiber !== null)
      throw workInProgress = returnFiber, error;
    panicOnRootError(root2, thrownValue);
    return;
  }
  if (unitOfWork.flags & Incomplete) {
    let skipSiblings;
    if (
      // The current algorithm for both hydration and error handling assumes
      // that the tree is rendered sequentially. So we always skip the siblings.
      getIsHydrating2() || suspendedReason === SuspendedOnError
    )
      skipSiblings = !0;
    else if (
      // Check whether this is a prerender
      !workInProgressRootIsPrerendering && // Offscreen rendering is also a form of speculative rendering
      !includesSomeLane(workInProgressRootRenderLanes, OffscreenLane)
    ) {
      if (skipSiblings = !0, workInProgressRootDidSkipSuspendedSiblings = !0, suspendedReason === SuspendedOnData || suspendedReason === SuspendedOnAction || suspendedReason === SuspendedOnImmediate || suspendedReason === SuspendedOnDeprecatedThrowPromise) {
        let boundary = getSuspenseHandler();
        boundary !== null && boundary.tag === 13 && (boundary.flags |= ScheduleRetry);
      }
    } else
      skipSiblings = !1;
    unwindUnitOfWork(unitOfWork, skipSiblings);
  } else
    completeUnitOfWork(unitOfWork);
}
function markSpawnedRetryLane(lane) {
  workInProgressSuspendedRetryLanes = mergeLanes(
    workInProgressSuspendedRetryLanes,
    lane
  );
}
function panicOnRootError(root2, error) {
  workInProgressRootExitStatus = RootFatalErrored, logUncaughtError(root2, createCapturedValueAtFiber(error, root2.current)), workInProgress = null;
}
function completeUnitOfWork(unitOfWork) {
  let completedWork = unitOfWork;
  do {
    if ((completedWork.flags & Incomplete) !== NoFlags) {
      unwindUnitOfWork(completedWork, workInProgressRootDidSkipSuspendedSiblings);
      return;
    }
    let current3 = completedWork.alternate, returnFiber = completedWork.return, next;
    if (startProfilerTimer(completedWork), next = completeWork(current3, completedWork, entangledRenderLanes), !1, next !== null) {
      workInProgress = next;
      return;
    }
    let siblingFiber = completedWork.sibling;
    if (siblingFiber !== null) {
      workInProgress = siblingFiber;
      return;
    }
    completedWork = returnFiber, workInProgress = completedWork;
  } while (completedWork !== null);
  workInProgressRootExitStatus === RootInProgress && (workInProgressRootExitStatus = RootCompleted);
}
function unwindUnitOfWork(unitOfWork, skipSiblings) {
  let incompleteWork = unitOfWork;
  do {
    let current3 = incompleteWork.alternate, next = unwindWork(current3, incompleteWork, entangledRenderLanes);
    if (next !== null) {
      next.flags &= HostEffectMask, workInProgress = next;
      return;
    }
    if (!1) {
      stopProfilerTimerIfRunningAndRecordIncompleteDuration(incompleteWork);
      let actualDuration = incompleteWork.actualDuration, child = incompleteWork.child;
      for (; child !== null; )
        actualDuration += child.actualDuration, child = child.sibling;
      incompleteWork.actualDuration = actualDuration;
    }
    let returnFiber = incompleteWork.return;
    if (returnFiber !== null && (returnFiber.flags |= Incomplete, returnFiber.subtreeFlags = NoFlags, returnFiber.deletions = null), !skipSiblings) {
      let siblingFiber = incompleteWork.sibling;
      if (siblingFiber !== null) {
        workInProgress = siblingFiber;
        return;
      }
    }
    incompleteWork = returnFiber, workInProgress = incompleteWork;
  } while (incompleteWork !== null);
  workInProgressRootExitStatus = RootSuspendedAtTheShell, workInProgress = null;
}
function completeRoot(root2, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedState, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
  root2.cancelPendingCommit = null;
  do
    flushPendingEffects2();
  while (pendingEffectsStatus !== NO_PENDING_EFFECTS);
  if ((executionContext & (RenderContext | CommitContext)) !== NoContext)
    throw new Error("Should not already be working.");
  if (!1)
    if (setCurrentTrackFromLanes(lanes), isGestureRender(lanes) && (completedRenderStartTime < gestureClampTime && (completedRenderStartTime = gestureClampTime), completedRenderEndTime < gestureClampTime && (completedRenderEndTime = gestureClampTime)), exitStatus === RootErrored)
      logErroredRenderPhase(
        completedRenderStartTime,
        completedRenderEndTime,
        lanes,
        workInProgressUpdateTask
      );
    else if (recoverableErrors !== null) {
      let hydrationFailed = finishedWork !== null && finishedWork.alternate !== null && finishedWork.alternate.memoizedState.isDehydrated && (finishedWork.flags & ForceClientRender) !== NoFlags;
      logRecoveredRenderPhase(
        completedRenderStartTime,
        completedRenderEndTime,
        lanes,
        recoverableErrors,
        hydrationFailed,
        workInProgressUpdateTask
      );
    } else
      logRenderPhase(
        completedRenderStartTime,
        completedRenderEndTime,
        lanes,
        workInProgressUpdateTask
      );
  if (!1, finishedWork === null) {
    !1, !1;
    return;
  }
  if (finishedWork === root2.current)
    throw new Error(
      "Cannot commit the same tree as before. This error is likely caused by a bug in React. Please file an issue."
    );
  if (root2 === workInProgressRoot && (workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = NoLanes), pendingFinishedWork = finishedWork, pendingEffectsRoot = root2, pendingEffectsLanes = lanes, pendingPassiveTransitions = transitions, pendingRecoverableErrors = recoverableErrors, pendingDidIncludeRenderPhaseUpdate = didIncludeRenderPhaseUpdate, !1, !1) {
    let committingGesture = root2.pendingGestures;
    if (committingGesture !== null && !committingGesture.committing) {
      markRootSuspended2(root2, lanes, spawnedLane, !didSkipSuspendedSiblings), committingGesture.running === null ? applyGestureOnRoot(
        root2,
        finishedWork,
        recoverableErrors,
        suspendedState,
        0
      ) : (!1, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = NoLanes), root2.cancelPendingCommit = scheduleGestureCommit(
        committingGesture,
        completeRoot.bind(
          null,
          root2,
          finishedWork,
          lanes,
          recoverableErrors,
          transitions,
          didIncludeRenderPhaseUpdate,
          spawnedLane,
          updatedLanes,
          suspendedRetryLanes,
          didSkipSuspendedSiblings,
          exitStatus,
          suspendedState,
          "Waiting for the Gesture to finish",
          completedRenderStartTime,
          completedRenderEndTime
        )
      );
      return;
    }
  }
  commitRoot(
    root2,
    finishedWork,
    lanes,
    spawnedLane,
    updatedLanes,
    suspendedRetryLanes,
    suspendedState,
    suspendedCommitReason,
    completedRenderEndTime
  );
}
function commitRoot(root2, finishedWork, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, suspendedState, suspendedCommitReason, completedRenderEndTime) {
  let remainingLanes = mergeLanes(finishedWork.lanes, finishedWork.childLanes);
  pendingEffectsRemainingLanes = remainingLanes;
  let concurrentlyUpdatedLanes2 = getConcurrentlyUpdatedLanes();
  remainingLanes = mergeLanes(remainingLanes, concurrentlyUpdatedLanes2), !1, markRootFinished(
    root2,
    lanes,
    remainingLanes,
    spawnedLane,
    updatedLanes,
    suspendedRetryLanes
  ), didIncludeCommitPhaseUpdate = !1;
  let passiveSubtreeMask;
  pendingViewTransitionEvents = null, includesOnlyViewTransitionEligibleLanes(lanes) ? (pendingTransitionTypes = claimQueuedTransitionTypes(root2), passiveSubtreeMask = PassiveTransitionMask) : (pendingTransitionTypes = null, passiveSubtreeMask = PassiveMask), // If this subtree rendered with profiling this commit, we need to visit it to log it.
  (finishedWork.subtreeFlags & passiveSubtreeMask) !== NoFlags || (finishedWork.flags & passiveSubtreeMask) !== NoFlags ? (root2.callbackNode = null, root2.callbackPriority = NoLane, scheduleCallback3(NormalPriority2, () => (!1, pendingDelayedCommitReason === IMMEDIATE_COMMIT && (pendingDelayedCommitReason = DELAYED_PASSIVE_COMMIT), flushPassiveEffects(), null))) : (root2.callbackNode = null, root2.callbackPriority = NoLane), !1, resetShouldStartViewTransition();
  let subtreeHasBeforeMutationEffects = (finishedWork.subtreeFlags & (BeforeMutationMask | MutationMask)) !== NoFlags, rootHasBeforeMutationEffect = (finishedWork.flags & (BeforeMutationMask | MutationMask)) !== NoFlags;
  if (subtreeHasBeforeMutationEffects || rootHasBeforeMutationEffect) {
    let prevTransition = ReactSharedInternalsClient_default.T;
    ReactSharedInternalsClient_default.T = null;
    let previousPriority = getCurrentUpdatePriority();
    setCurrentUpdatePriority(DiscreteEventPriority);
    let prevExecutionContext = executionContext;
    executionContext |= CommitContext;
    try {
      commitBeforeMutationEffects(root2, finishedWork, lanes);
    } finally {
      executionContext = prevExecutionContext, setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
    }
  }
  !1, pendingEffectsStatus = PENDING_MUTATION_PHASE, shouldStartViewTransition ? (!1, pendingViewTransition = startViewTransition(
    suspendedState,
    root2.containerInfo,
    pendingTransitionTypes,
    flushMutationEffects,
    flushLayoutEffects,
    flushAfterMutationEffects,
    flushSpawnedWork,
    flushPassiveEffects,
    reportViewTransitionError,
    null,
    null
  )) : (flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork());
}
function reportViewTransitionError(error) {
  if (pendingEffectsStatus === NO_PENDING_EFFECTS)
    return;
  let onRecoverableError = pendingEffectsRoot.onRecoverableError;
  onRecoverableError(error, makeErrorInfo(null));
}
function suspendedViewTransition(reason) {
  !1;
}
function finishedViewTransition(lanes) {
  if (!1) {
    if ((animatingLanes & lanes) === NoLanes)
      return;
    let task = animatingTask;
    stopAnimating(lanes), isGestureRender(lanes) && !isGestureRender(workInProgressRootRenderLanes) && !isGestureRender(pendingEffectsLanes) && (setCurrentTrackFromLanes(GestureLane), logAnimatingPhase(gestureClampTime, now(), task)), includesTransitionLane(lanes) && !includesTransitionLane(workInProgressRootRenderLanes) && !includesTransitionLane(pendingEffectsLanes) && (setCurrentTrackFromLanes(SomeTransitionLane), logAnimatingPhase(transitionClampTime, now(), task)), includesRetryLane(lanes) && !includesRetryLane(workInProgressRootRenderLanes) && !includesRetryLane(pendingEffectsLanes) && (setCurrentTrackFromLanes(SomeRetryLane), logAnimatingPhase(retryClampTime, now(), task)), includesIdleGroupLanes(lanes) && !includesIdleGroupLanes(workInProgressRootRenderLanes) && !includesIdleGroupLanes(pendingEffectsLanes) && (setCurrentTrackFromLanes(IdleLane), logAnimatingPhase(idleClampTime, now(), task));
  }
}
function flushAfterMutationEffects() {
  if (pendingEffectsStatus !== PENDING_AFTER_MUTATION_PHASE)
    return;
  pendingEffectsStatus = NO_PENDING_EFFECTS, commitAfterMutationEffects(pendingEffectsRoot, pendingFinishedWork, pendingEffectsLanes), pendingEffectsStatus = PENDING_SPAWNED_WORK;
}
function flushMutationEffects() {
  if (pendingEffectsStatus !== PENDING_MUTATION_PHASE)
    return;
  pendingEffectsStatus = NO_PENDING_EFFECTS;
  let root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, subtreeMutationHasEffects = (finishedWork.subtreeFlags & MutationMask) !== NoFlags, rootMutationHasEffect = (finishedWork.flags & MutationMask) !== NoFlags;
  if (subtreeMutationHasEffects || rootMutationHasEffect) {
    let prevTransition = ReactSharedInternalsClient_default.T;
    ReactSharedInternalsClient_default.T = null;
    let previousPriority = getCurrentUpdatePriority();
    setCurrentUpdatePriority(DiscreteEventPriority);
    let prevExecutionContext = executionContext;
    executionContext |= CommitContext;
    try {
      commitMutationEffects(root2, finishedWork, lanes), !1, resetAfterCommit(root2.containerInfo);
    } finally {
      executionContext = prevExecutionContext, setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
    }
  }
  root2.current = finishedWork, pendingEffectsStatus = PENDING_LAYOUT_PHASE;
}
function flushLayoutEffects() {
  if (pendingEffectsStatus !== PENDING_LAYOUT_PHASE)
    return;
  if (pendingEffectsStatus = NO_PENDING_EFFECTS, !1) {
    let suspendedViewTransitionReason = pendingSuspendedViewTransitionReason;
    suspendedViewTransitionReason !== null && (recordCommitTime(), logSuspendedViewTransitionPhase(
      commitEndTime,
      // The start is the end of the first commit part.
      commitStartTime,
      // The end is the start of the second commit part.
      suspendedViewTransitionReason,
      animatingTask
    ));
  }
  let root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes;
  if (!1) {
    let cleanUpIndicator = root2.pendingIndicator;
    if (cleanUpIndicator !== null && root2.indicatorLanes === NoLanes) {
      let prevTransition = ReactSharedInternalsClient_default.T;
      ReactSharedInternalsClient_default.T = null;
      let previousPriority = getCurrentUpdatePriority();
      setCurrentUpdatePriority(DiscreteEventPriority);
      let prevExecutionContext = executionContext;
      executionContext |= CommitContext, root2.pendingIndicator = null;
      try {
        cleanUpIndicator();
      } catch (x) {
        reportGlobalError_default(x);
      } finally {
        executionContext = prevExecutionContext, setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
      }
    }
  }
  let subtreeHasLayoutEffects = (finishedWork.subtreeFlags & LayoutMask) !== NoFlags, rootHasLayoutEffect = (finishedWork.flags & LayoutMask) !== NoFlags;
  if (subtreeHasLayoutEffects || rootHasLayoutEffect) {
    let prevTransition = ReactSharedInternalsClient_default.T;
    ReactSharedInternalsClient_default.T = null;
    let previousPriority = getCurrentUpdatePriority();
    setCurrentUpdatePriority(DiscreteEventPriority);
    let prevExecutionContext = executionContext;
    executionContext |= CommitContext;
    try {
      !1, commitLayoutEffects(finishedWork, root2, lanes), !1;
    } finally {
      executionContext = prevExecutionContext, setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
    }
  }
  let completedRenderEndTime = pendingEffectsRenderEndTime, suspendedCommitReason = pendingSuspendedCommitReason;
  !1, pendingEffectsStatus = PENDING_AFTER_MUTATION_PHASE;
}
function flushSpawnedWork() {
  if (pendingEffectsStatus !== PENDING_SPAWNED_WORK && // If a startViewTransition times out, we might flush this earlier than
  // after mutation phase. In that case, we just skip the after mutation phase.
  pendingEffectsStatus !== PENDING_AFTER_MUTATION_PHASE)
    return;
  if (!1) {
    let startViewTransitionStartTime = commitEndTime;
    recordCommitEndTime(), logStartViewTransitionYieldPhase(
      startViewTransitionStartTime,
      commitEndTime,
      pendingDelayedCommitReason === ABORTED_VIEW_TRANSITION_COMMIT,
      animatingTask
    ), pendingDelayedCommitReason !== ABORTED_VIEW_TRANSITION_COMMIT && (pendingDelayedCommitReason = ANIMATION_STARTED_COMMIT);
  }
  pendingEffectsStatus = NO_PENDING_EFFECTS;
  let committedViewTransition = pendingViewTransition;
  pendingViewTransition = null, requestPaint();
  let root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors, didIncludeRenderPhaseUpdate = pendingDidIncludeRenderPhaseUpdate, passiveSubtreeMask = includesOnlyViewTransitionEligibleLanes(lanes) ? PassiveTransitionMask : PassiveMask, rootDidHavePassiveEffects = (
    // If this subtree rendered with profiling this commit, we need to visit it to log it.
    (finishedWork.subtreeFlags & passiveSubtreeMask) !== NoFlags || (finishedWork.flags & passiveSubtreeMask) !== NoFlags
  );
  rootDidHavePassiveEffects ? pendingEffectsStatus = PENDING_PASSIVE_PHASE : (pendingEffectsStatus = NO_PENDING_EFFECTS, pendingEffectsRoot = null, pendingFinishedWork = null, releaseRootPooledCache(root2, root2.pendingLanes));
  let remainingLanes = root2.pendingLanes;
  remainingLanes === NoLanes && (legacyErrorBoundariesThatAlreadyFailed = null);
  let renderPriority = lanesToEventPriority(lanes);
  if (onCommitRoot(finishedWork.stateNode, renderPriority), !1, recoverableErrors !== null) {
    let prevTransition = ReactSharedInternalsClient_default.T, previousUpdateLanePriority = getCurrentUpdatePriority();
    setCurrentUpdatePriority(DiscreteEventPriority), ReactSharedInternalsClient_default.T = null;
    try {
      let onRecoverableError = root2.onRecoverableError;
      for (let i = 0; i < recoverableErrors.length; i++) {
        let recoverableError = recoverableErrors[i], errorInfo = makeErrorInfo(recoverableError.stack);
        onRecoverableError(recoverableError.value, errorInfo);
      }
    } finally {
      ReactSharedInternalsClient_default.T = prevTransition, setCurrentUpdatePriority(previousUpdateLanePriority);
    }
  }
  if (!0) {
    let pendingEvents = pendingViewTransitionEvents, pendingTypes = pendingTransitionTypes;
    if (pendingTransitionTypes = null, pendingEvents !== null && (pendingViewTransitionEvents = null, pendingTypes === null && (pendingTypes = []), committedViewTransition !== null))
      for (let i = 0; i < pendingEvents.length; i++) {
        let viewTransitionEvent = pendingEvents[i], cleanup = viewTransitionEvent(pendingTypes);
        cleanup !== void 0 && addViewTransitionFinishedListener(committedViewTransition, cleanup);
      }
  }
  if (includesSyncLane(pendingEffectsLanes) && !0 && flushPendingEffects2(), ensureRootIsScheduled(root2), remainingLanes = root2.pendingLanes, // Was the finished render the result of an update (not hydration)?
  includesSomeLane(lanes, UpdateLanes) && // Did it schedule a sync update?
  includesSomeLane(remainingLanes, SyncUpdateLanes) ? (!1, root2 === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root2), nestedUpdateKind = NESTED_UPDATE_SYNC_LANE) : (nestedUpdateCount = 0, rootWithNestedUpdates = null, nestedUpdateKind = NO_NESTED_UPDATE), !1, supportsHydration && flushHydrationEvents(), flushSyncWorkOnAllRoots(), !1, !1) {
    let prevRootTransitionCallbacks = root2.transitionCallbacks;
    prevRootTransitionCallbacks !== null && schedulePostPaintCallback((endTime) => {
      let prevPendingTransitionCallbacks = currentPendingTransitionCallbacks;
      prevPendingTransitionCallbacks !== null ? (currentPendingTransitionCallbacks = null, scheduleCallback3(IdlePriority, () => {
        processTransitionCallbacks(
          prevPendingTransitionCallbacks,
          endTime,
          prevRootTransitionCallbacks
        );
      })) : currentEndTime = endTime;
    });
  }
}
function applyGestureOnRoot(root2, finishedWork, recoverableErrors, suspendedState, renderEndTime) {
  let finishedGesture = root2.pendingGestures;
  if (finishedGesture === null) {
    ensureRootIsScheduled(root2);
    return;
  }
  !1, pendingViewTransitionEvents = null;
  let prevTransition = ReactSharedInternalsClient_default.T;
  ReactSharedInternalsClient_default.T = null;
  let previousPriority = getCurrentUpdatePriority();
  setCurrentUpdatePriority(DiscreteEventPriority);
  let prevExecutionContext = executionContext;
  executionContext |= CommitContext;
  try {
    insertDestinationClones(root2, finishedWork);
  } finally {
    executionContext = prevExecutionContext, setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
  }
  pendingTransitionTypes = finishedGesture.types, pendingEffectsStatus = PENDING_GESTURE_MUTATION_PHASE, pendingViewTransition = finishedGesture.running = startGestureTransition(
    suspendedState,
    root2.containerInfo,
    finishedGesture.provider,
    finishedGesture.rangeStart,
    finishedGesture.rangeEnd,
    pendingTransitionTypes,
    flushGestureMutations,
    flushGestureAnimations,
    reportViewTransitionError,
    null
  );
}
function flushGestureMutations() {
  if (!!1 || pendingEffectsStatus !== PENDING_GESTURE_MUTATION_PHASE)
    return;
  pendingEffectsStatus = NO_PENDING_EFFECTS;
  let root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, prevTransition = ReactSharedInternalsClient_default.T;
  ReactSharedInternalsClient_default.T = null;
  let previousPriority = getCurrentUpdatePriority();
  setCurrentUpdatePriority(DiscreteEventPriority);
  let prevExecutionContext = executionContext;
  executionContext |= CommitContext;
  try {
    applyDepartureTransitions(root2, finishedWork);
  } finally {
    executionContext = prevExecutionContext, setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
  }
  !1, pendingEffectsStatus = PENDING_GESTURE_ANIMATION_PHASE;
}
function flushGestureAnimations() {
  if (!!1 || (flushGestureMutations(), pendingEffectsStatus !== PENDING_GESTURE_ANIMATION_PHASE))
    return;
  let lanes = pendingEffectsLanes;
  if (!1) {
    let startViewTransitionStartTime = commitEndTime;
    recordCommitEndTime(), logStartViewTransitionYieldPhase(
      startViewTransitionStartTime,
      commitEndTime,
      pendingDelayedCommitReason === ABORTED_VIEW_TRANSITION_COMMIT,
      animatingTask
    ), pendingDelayedCommitReason !== ABORTED_VIEW_TRANSITION_COMMIT && (pendingDelayedCommitReason = ANIMATION_STARTED_COMMIT);
  }
  pendingEffectsStatus = NO_PENDING_EFFECTS;
  let root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork;
  pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = NoLanes, pendingViewTransition = null;
  let prevTransition = ReactSharedInternalsClient_default.T;
  ReactSharedInternalsClient_default.T = null;
  let previousPriority = getCurrentUpdatePriority();
  setCurrentUpdatePriority(DiscreteEventPriority);
  let prevExecutionContext = executionContext;
  executionContext |= CommitContext;
  try {
    startGestureAnimations(root2, finishedWork);
  } finally {
    executionContext = prevExecutionContext, setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
  }
  if (!0) {
    let pendingEvents = pendingViewTransitionEvents, pendingTypes = pendingTransitionTypes;
    if (pendingTransitionTypes = null, pendingEvents !== null) {
      pendingViewTransitionEvents = null, pendingTypes === null && (pendingTypes = []);
      let appliedGesture = root2.pendingGestures;
      if (appliedGesture !== null) {
        let runningTransition = appliedGesture.running;
        if (runningTransition !== null)
          for (let i = 0; i < pendingEvents.length; i++) {
            let viewTransitionEvent = pendingEvents[i], cleanup = viewTransitionEvent(pendingTypes);
            cleanup !== void 0 && addViewTransitionFinishedListener(runningTransition, cleanup);
          }
      }
    }
  }
  !1, ensureRootIsScheduled(root2);
}
function makeErrorInfo(componentStack) {
  return {
    componentStack
  };
}
function releaseRootPooledCache(root2, remainingLanes) {
  if ((root2.pooledCacheLanes &= remainingLanes) === NoLanes) {
    let pooledCache = root2.pooledCache;
    pooledCache != null && (root2.pooledCache = null, releaseCache(pooledCache));
  }
}
function flushPendingEffectsDelayed() {
  return pendingDelayedCommitReason === IMMEDIATE_COMMIT && (pendingDelayedCommitReason = DELAYED_PASSIVE_COMMIT), flushPendingEffects2();
}
function flushPendingEffects2() {
  return pendingViewTransition !== null && (stopViewTransition(pendingViewTransition), pendingViewTransition = null, pendingDelayedCommitReason = ABORTED_VIEW_TRANSITION_COMMIT), flushGestureMutations(), flushGestureAnimations(), flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork(), flushPassiveEffects();
}
function flushPassiveEffects() {
  if (pendingEffectsStatus !== PENDING_PASSIVE_PHASE)
    return !1;
  let root2 = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
  pendingEffectsRemainingLanes = NoLanes;
  let renderPriority = lanesToEventPriority(pendingEffectsLanes), priority = lowerEventPriority(DefaultEventPriority, renderPriority), prevTransition = ReactSharedInternalsClient_default.T, previousPriority = getCurrentUpdatePriority();
  try {
    return setCurrentUpdatePriority(priority), ReactSharedInternalsClient_default.T = null, flushPassiveEffectsImpl();
  } finally {
    setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition, releaseRootPooledCache(root2, remainingLanes);
  }
}
function flushPassiveEffectsImpl() {
  let transitions = pendingPassiveTransitions;
  pendingPassiveTransitions = null;
  let root2 = pendingEffectsRoot, lanes = pendingEffectsLanes;
  if (pendingEffectsStatus = NO_PENDING_EFFECTS, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = NoLanes, !1, (executionContext & (RenderContext | CommitContext)) !== NoContext)
    throw new Error("Cannot flush passive effects while already rendering.");
  !1;
  let passiveEffectStartTime = 0;
  !1, !1;
  let prevExecutionContext = executionContext;
  if (executionContext |= CommitContext, commitPassiveUnmountEffects(root2.current), commitPassiveMountEffects(
    root2,
    root2.current,
    lanes,
    transitions,
    pendingEffectsRenderEndTime
  ), !1, executionContext = prevExecutionContext, !1) {
    let passiveEffectsEndTime = now();
    logPassiveCommitPhase(
      passiveEffectStartTime,
      passiveEffectsEndTime,
      commitErrors,
      workInProgressUpdateTask
    ), finalizeRender(lanes, passiveEffectsEndTime);
  }
  if (flushSyncWorkOnAllRoots(), !1) {
    let prevPendingTransitionCallbacks = currentPendingTransitionCallbacks, prevRootTransitionCallbacks = root2.transitionCallbacks, prevEndTime = currentEndTime;
    prevPendingTransitionCallbacks !== null && prevRootTransitionCallbacks !== null && prevEndTime !== null && (currentPendingTransitionCallbacks = null, currentEndTime = null, scheduleCallback3(IdlePriority, () => {
      processTransitionCallbacks(
        prevPendingTransitionCallbacks,
        prevEndTime,
        prevRootTransitionCallbacks
      );
    }));
  }
  if (!1, onPostCommitRoot(root2), !1) {
    let stateNode = root2.current.stateNode;
    stateNode.effectDuration = 0, stateNode.passiveEffectDuration = 0;
  }
  return !0;
}
function isAlreadyFailedLegacyErrorBoundary(instance) {
  return legacyErrorBoundariesThatAlreadyFailed !== null && legacyErrorBoundariesThatAlreadyFailed.has(instance);
}
function markLegacyErrorBoundaryAsFailed(instance) {
  legacyErrorBoundariesThatAlreadyFailed === null ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([instance]) : legacyErrorBoundariesThatAlreadyFailed.add(instance);
}
function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
  let errorInfo = createCapturedValueAtFiber(error, sourceFiber);
  !1;
  let update = createRootErrorUpdate(
    rootFiber.stateNode,
    errorInfo,
    SyncLane
  ), root2 = enqueueUpdate2(rootFiber, update, SyncLane);
  root2 !== null && (markRootUpdated2(root2, SyncLane), ensureRootIsScheduled(root2));
}
function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
  if (sourceFiber.tag === 3) {
    captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
    return;
  }
  let fiber = nearestMountedAncestor;
  for (; fiber !== null; ) {
    if (fiber.tag === 3) {
      captureCommitPhaseErrorOnRoot(fiber, sourceFiber, error);
      return;
    } else if (fiber.tag === 1) {
      let ctor = fiber.type, instance = fiber.stateNode;
      if (typeof ctor.getDerivedStateFromError == "function" || typeof instance.componentDidCatch == "function" && !isAlreadyFailedLegacyErrorBoundary(instance)) {
        let errorInfo = createCapturedValueAtFiber(error, sourceFiber);
        !1;
        let update = createClassErrorUpdate(SyncLane), root2 = enqueueUpdate2(fiber, update, SyncLane);
        root2 !== null && (initializeClassErrorUpdate(update, root2, fiber, errorInfo), markRootUpdated2(root2, SyncLane), ensureRootIsScheduled(root2));
        return;
      }
    }
    fiber = fiber.return;
  }
}
function attachPingListener(root2, wakeable, lanes) {
  let pingCache = root2.pingCache, threadIDs;
  if (pingCache === null ? (pingCache = root2.pingCache = new PossiblyWeakMap2(), threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs)) : (threadIDs = pingCache.get(wakeable), threadIDs === void 0 && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs))), !threadIDs.has(lanes)) {
    workInProgressRootDidAttachPingListener = !0, threadIDs.add(lanes);
    let ping = pingSuspendedRoot.bind(null, root2, wakeable, lanes);
    !1, wakeable.then(ping, ping);
  }
}
function pingSuspendedRoot(root2, wakeable, pingedLanes) {
  let pingCache = root2.pingCache;
  pingCache !== null && pingCache.delete(wakeable), markRootPinged2(root2, pingedLanes), !1, workInProgressRoot === root2 && isSubsetOfLanes(workInProgressRootRenderLanes, pingedLanes) && (workInProgressRootExitStatus === RootSuspendedWithDelay || workInProgressRootExitStatus === RootSuspended && includesOnlyRetries(workInProgressRootRenderLanes) && now() - globalMostRecentFallbackTime < FALLBACK_THROTTLE_MS ? (executionContext & RenderContext) === NoContext ? prepareFreshStack(root2, NoLanes) : workInProgressRootPingedLanes = mergeLanes(
    workInProgressRootPingedLanes,
    pingedLanes
  ) : workInProgressRootPingedLanes = mergeLanes(
    workInProgressRootPingedLanes,
    pingedLanes
  ), workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = NoLanes)), ensureRootIsScheduled(root2);
}
function pingGestureRoot(root2) {
  root2.pendingGestures !== null && (markRootPinged2(root2, GestureLane), ensureRootIsScheduled(root2));
}
function restartGestureRoot(root2) {
  if (workInProgressRoot === root2 && isGestureRender(workInProgressRootRenderLanes))
    (executionContext & RenderContext) === NoContext && prepareFreshStack(root2, NoLanes);
  else if (root2.cancelPendingCommit !== null && isGestureRender(pendingEffectsLanes)) {
    let cancelPendingCommit = root2.cancelPendingCommit;
    cancelPendingCommit !== null && (root2.cancelPendingCommit = null, cancelPendingCommit());
  }
  root2.pendingGestures !== null && markRootPinged2(root2, GestureLane), ensureRootIsScheduled(root2);
}
function retryTimedOutBoundary(boundaryFiber, retryLane) {
  retryLane === NoLane && (retryLane = requestRetryLane(boundaryFiber));
  let root2 = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
  root2 !== null && (markRootUpdated2(root2, retryLane), ensureRootIsScheduled(root2));
}
function retryDehydratedSuspenseBoundary(boundaryFiber) {
  let suspenseState = boundaryFiber.memoizedState, retryLane = NoLane;
  suspenseState !== null && (retryLane = suspenseState.retryLane), retryTimedOutBoundary(boundaryFiber, retryLane);
}
function resolveRetryWakeable(boundaryFiber, wakeable) {
  let retryLane = NoLane, retryCache;
  switch (boundaryFiber.tag) {
    case 31:
    case 13:
      retryCache = boundaryFiber.stateNode;
      let suspenseState = boundaryFiber.memoizedState;
      suspenseState !== null && (retryLane = suspenseState.retryLane);
      break;
    case 19:
      retryCache = boundaryFiber.stateNode;
      break;
    case 22: {
      retryCache = boundaryFiber.stateNode._retryCache;
      break;
    }
    default:
      throw new Error(
        "Pinged unknown suspense boundary type. This is probably a bug in React."
      );
  }
  retryCache !== null && retryCache.delete(wakeable), retryTimedOutBoundary(boundaryFiber, retryLane);
}
function throwForcedInfiniteRenderLoopError(root2, renderLanes2) {
  throw root2 !== null && (root2.errorRecoveryDisabledLanes = mergeLanes(
    root2.errorRecoveryDisabledLanes,
    renderLanes2
  )), new Error(
    "Maximum update depth exceeded. This could be an infinite loop. This can happen when a component repeatedly calls setState during render phase or inside useLayoutEffect, causing infinite render loop. React limits the number of nested updates to prevent infinite loops."
  );
}
function throwIfInfiniteUpdateLoopDetected(isFromInfiniteRenderLoopDetectionInstrumentation) {
  if (nestedUpdateCount > NESTED_UPDATE_LIMIT) {
    nestedUpdateCount = 0, nestedPassiveUpdateCount = 0, rootWithNestedUpdates = null, rootWithPassiveNestedUpdates = null;
    let updateKind = nestedUpdateKind;
    if (nestedUpdateKind = NO_NESTED_UPDATE, !1)
      if (updateKind === NESTED_UPDATE_SYNC_LANE)
        if (isFromInfiniteRenderLoopDetectionInstrumentation || (executionContext & RenderContext) !== NoContext)
          !1;
        else
          throw new Error(
            "Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops."
          );
      else updateKind === NESTED_UPDATE_PHASE_SPAWN && !1 && throwForcedInfiniteRenderLoopError(
        workInProgressRoot,
        workInProgressRootRenderLanes
      );
    else
      throw new Error(
        "Maximum update depth exceeded. This can happen when a component repeatedly calls setState inside componentWillUpdate or componentDidUpdate. React limits the number of nested updates to prevent infinite loops."
      );
  }
}
function restorePendingUpdaters(root2, lanes) {
  !1;
}
function scheduleCallback3(priorityLevel, callback) {
  return scheduleCallback(priorityLevel, callback);
}
function shouldForceFlushFallbacksInDEV() {
  return !1;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberRootScheduler.js
var firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = !1;
var mightHavePendingSyncWork = !1, isFlushingWork = !1, currentEventTransitionLane = NoLane;
function ensureRootIsScheduled(root2) {
  root2 === lastScheduledRoot || root2.next !== null || (lastScheduledRoot === null ? firstScheduledRoot = lastScheduledRoot = root2 : (lastScheduledRoot.next = root2, lastScheduledRoot = root2)), mightHavePendingSyncWork = !0, ensureScheduleIsScheduled();
}
function ensureScheduleIsScheduled() {
  didScheduleMicrotask || (didScheduleMicrotask = !0, scheduleImmediateRootScheduleTask());
}
function flushSyncWorkOnAllRoots() {
  flushSyncWorkAcrossRoots_impl(NoLanes, !1);
}
function flushSyncWorkOnLegacyRootsOnly() {
  !0;
}
function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
  if (isFlushingWork || !mightHavePendingSyncWork)
    return;
  let didPerformSomeWork;
  isFlushingWork = !0;
  do {
    didPerformSomeWork = !1;
    let root2 = firstScheduledRoot;
    for (; root2 !== null; ) {
      if (!(onlyLegacy && !0))
        if (syncTransitionLanes !== NoLanes) {
          let nextLanes = getNextLanesToFlushSync(root2, syncTransitionLanes);
          nextLanes !== NoLanes && (didPerformSomeWork = !0, performSyncWorkOnRoot(root2, nextLanes));
        } else {
          let workInProgressRoot2 = getWorkInProgressRoot(), workInProgressRootRenderLanes2 = getWorkInProgressRootRenderLanes(), rootHasPendingCommit = root2.cancelPendingCommit !== null || root2.timeoutHandle !== noTimeout, nextLanes = getNextLanes(
            root2,
            root2 === workInProgressRoot2 ? workInProgressRootRenderLanes2 : NoLanes,
            rootHasPendingCommit
          );
          (includesSyncLane(nextLanes) || !1) && !checkIfRootIsPrerendering(root2, nextLanes) && (didPerformSomeWork = !0, performSyncWorkOnRoot(root2, nextLanes));
        }
      root2 = root2.next;
    }
  } while (didPerformSomeWork);
  isFlushingWork = !1;
}
function processRootScheduleInImmediateTask() {
  !1, processRootScheduleInMicrotask();
}
function processRootScheduleInMicrotask() {
  didScheduleMicrotask = !1, mightHavePendingSyncWork = !1;
  let syncTransitionLanes = NoLanes;
  currentEventTransitionLane !== NoLane && (shouldAttemptEagerTransition() ? syncTransitionLanes = currentEventTransitionLane : !1);
  let currentTime = now(), prev = null, root2 = firstScheduledRoot;
  for (; root2 !== null; ) {
    let next = root2.next, nextLanes = scheduleTaskForRootDuringMicrotask(root2, currentTime);
    nextLanes === NoLane ? (root2.next = null, prev === null ? firstScheduledRoot = next : prev.next = next, next === null && (lastScheduledRoot = prev)) : (prev = root2, // Skip the optimization if syncTransitionLanes is set
    (syncTransitionLanes !== NoLanes || // Common case: we're not treating any extra lanes as synchronous, so we
    // can just check if the next lanes are sync.
    includesSyncLane(nextLanes) || !1) && (mightHavePendingSyncWork = !0)), root2 = next;
  }
  hasPendingCommitEffects() || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, !1), currentEventTransitionLane !== NoLane && (currentEventTransitionLane = NoLane, startDefaultTransitionIndicatorIfNeeded());
}
function startDefaultTransitionIndicatorIfNeeded() {
  if (!!1)
    return;
  startIsomorphicDefaultIndicatorIfNeeded();
  let root2 = firstScheduledRoot;
  for (; root2 !== null; ) {
    if (root2.indicatorLanes !== NoLanes && root2.pendingIndicator === null)
      if (hasOngoingIsomorphicIndicator())
        root2.pendingIndicator = retainIsomorphicIndicator();
      else
        try {
          let onDefaultTransitionIndicator = root2.onDefaultTransitionIndicator;
          root2.pendingIndicator = onDefaultTransitionIndicator() || noop;
        } catch (x) {
          root2.pendingIndicator = noop, reportGlobalError_default(x);
        }
    root2 = root2.next;
  }
}
function scheduleTaskForRootDuringMicrotask(root2, currentTime) {
  markStarvedLanesAsExpired(root2, currentTime);
  let rootWithPendingPassiveEffects = getRootWithPendingPassiveEffects(), pendingPassiveEffectsLanes = getPendingPassiveEffectsLanes(), workInProgressRoot2 = getWorkInProgressRoot(), workInProgressRootRenderLanes2 = getWorkInProgressRootRenderLanes(), rootHasPendingCommit = root2.cancelPendingCommit !== null || root2.timeoutHandle !== noTimeout, nextLanes = getNextLanes(
    root2,
    root2 === workInProgressRoot2 ? workInProgressRootRenderLanes2 : NoLanes,
    rootHasPendingCommit
  ), existingCallbackNode = root2.callbackNode;
  if (
    // Check if there's nothing to work on
    nextLanes === NoLanes || // If this root is currently suspended and waiting for data to resolve, don't
    // schedule a task to render it. We'll either wait for a ping, or wait to
    // receive an update.
    //
    // Suspended render phase
    root2 === workInProgressRoot2 && isWorkLoopSuspendedOnData() || // Suspended commit phase
    root2.cancelPendingCommit !== null
  )
    return existingCallbackNode !== null && cancelCallback2(existingCallbackNode), root2.callbackNode = null, root2.callbackPriority = NoLane, NoLane;
  if (includesSyncLane(nextLanes) && // If we're prerendering, then we should use the concurrent work loop
  // even if the lanes are synchronous, so that prerendering never blocks
  // the main thread.
  !checkIfRootIsPrerendering(root2, nextLanes))
    return existingCallbackNode !== null && cancelCallback2(existingCallbackNode), root2.callbackPriority = SyncLane, root2.callbackNode = null, SyncLane;
  {
    let existingCallbackPriority = root2.callbackPriority, newCallbackPriority = getHighestPriorityLane(nextLanes);
    if (newCallbackPriority === existingCallbackPriority)
      return newCallbackPriority;
    cancelCallback2(existingCallbackNode);
    let schedulerPriorityLevel;
    switch (lanesToEventPriority(nextLanes)) {
      // Scheduler does have an "ImmediatePriority", but now that we use
      // microtasks for sync work we no longer use that. Any sync work that
      // reaches this path is meant to be time sliced.
      case DiscreteEventPriority:
      case ContinuousEventPriority:
        schedulerPriorityLevel = UserBlockingPriority;
        break;
      case DefaultEventPriority:
        schedulerPriorityLevel = NormalPriority2;
        break;
      case IdleEventPriority:
        schedulerPriorityLevel = IdlePriority;
        break;
      default:
        schedulerPriorityLevel = NormalPriority2;
        break;
    }
    let newCallbackNode = scheduleCallback4(
      schedulerPriorityLevel,
      performWorkOnRootViaSchedulerTask.bind(null, root2)
    );
    return root2.callbackPriority = newCallbackPriority, root2.callbackNode = newCallbackNode, newCallbackPriority;
  }
}
function performWorkOnRootViaSchedulerTask(root2, didTimeout) {
  if (!1, !1, hasPendingCommitEffects())
    return root2.callbackNode = null, root2.callbackPriority = NoLane, null;
  let originalCallbackNode = root2.callbackNode;
  if (flushPendingEffectsDelayed() && root2.callbackNode !== originalCallbackNode)
    return null;
  let workInProgressRoot2 = getWorkInProgressRoot(), workInProgressRootRenderLanes2 = getWorkInProgressRootRenderLanes(), rootHasPendingCommit = root2.cancelPendingCommit !== null || root2.timeoutHandle !== noTimeout, lanes = getNextLanes(
    root2,
    root2 === workInProgressRoot2 ? workInProgressRootRenderLanes2 : NoLanes,
    rootHasPendingCommit
  );
  return lanes === NoLanes ? null : (performWorkOnRoot(root2, lanes, !!1 && didTimeout), scheduleTaskForRootDuringMicrotask(root2, now()), root2.callbackNode != null && root2.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root2) : null);
}
function performSyncWorkOnRoot(root2, lanes) {
  if (flushPendingEffects2())
    return null;
  !1, performWorkOnRoot(root2, lanes, !0);
}
function scheduleCallback4(priorityLevel, callback) {
  return scheduleCallback(priorityLevel, callback);
}
function cancelCallback2(callbackNode) {
  callbackNode !== null && cancelCallback(callbackNode);
}
function scheduleImmediateRootScheduleTask() {
  supportsMicrotasks ? scheduleMicrotask(() => {
    if ((getExecutionContext() & (RenderContext | CommitContext)) !== NoContext) {
      scheduleCallback(
        ImmediatePriority,
        processRootScheduleInImmediateTask
      );
      return;
    }
    processRootScheduleInMicrotask();
  }) : scheduleCallback(
    ImmediatePriority,
    processRootScheduleInImmediateTask
  );
}
function requestTransitionLane(transition) {
  if (currentEventTransitionLane === NoLane) {
    let actionScopeLane = peekEntangledActionLane();
    currentEventTransitionLane = actionScopeLane !== NoLane ? (
      // We're inside an async action scope. Reuse the same lane.
      actionScopeLane
    ) : (
      // We may or may not be inside an async action scope. If we are, this
      // is the first update in that scope. Either way, we need to get a
      // fresh transition lane.
      claimNextTransitionUpdateLane()
    );
  }
  return currentEventTransitionLane;
}
function didCurrentEventScheduleTransition() {
  return currentEventTransitionLane !== NoLane;
}
function markIndicatorHandled(root2) {
  !1;
}

// ../facebook/react/packages/react-dom-bindings/src/events/plugins/FormActionEventPlugin.js
function coerceFormActionProp(actionProp) {
  return actionProp == null || typeof actionProp == "symbol" || typeof actionProp == "boolean" ? null : typeof actionProp == "function" ? actionProp : sanitizeURL_default(
    actionProp
  );
}
function extractEvents6(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  if (domEventName !== "submit" || !maybeTargetInst || maybeTargetInst.stateNode !== nativeEventTarget)
    return;
  let formInst = maybeTargetInst, form = nativeEventTarget, action = coerceFormActionProp(
    getFiberCurrentPropsFromNode(form).action
  ), submitter = nativeEvent.submitter, submitterAction;
  if (submitter) {
    let submitterProps = getFiberCurrentPropsFromNode(submitter);
    submitterAction = submitterProps ? coerceFormActionProp(submitterProps.formAction) : (
      // The built-in Flow type is ?string, wider than the spec
      submitter.getAttribute("formAction")
    ), submitterAction !== null && (action = submitterAction, submitter = null);
  }
  let event = new SyntheticEvent(
    "action",
    "action",
    null,
    nativeEvent,
    nativeEventTarget
  );
  function submitForm() {
    if (nativeEvent.defaultPrevented) {
      if (didCurrentEventScheduleTransition()) {
        let formData = new FormData(form, submitter), pendingState = {
          pending: !0,
          data: formData,
          method: form.method,
          action
        };
        startHostTransition(
          formInst,
          pendingState,
          // Pass `null` as the action
          // TODO: Consider splitting up startHostTransition into two separate
          // functions, one that sets the form status and one that invokes
          // the action.
          null,
          formData
        );
      }
    } else if (typeof action == "function") {
      event.preventDefault();
      let formData = new FormData(form, submitter), pendingState = {
        pending: !0,
        data: formData,
        method: form.method,
        action
      };
      startHostTransition(formInst, pendingState, action, formData);
    }
  }
  dispatchQueue.push({
    event,
    listeners: [
      {
        instance: null,
        listener: submitForm,
        currentTarget: form
      }
    ]
  });
}
function dispatchReplayedFormAction(formInst, form, action, formData) {
  let pendingState = {
    pending: !0,
    data: formData,
    method: form.method,
    action
  };
  startHostTransition(formInst, pendingState, action, formData);
}

// ../facebook/react/packages/react-dom-bindings/src/events/plugins/ScrollEndEventPlugin.js
var isScrollEndEventSupported = !1, isTouchStarted = !1, isMouseDown = !1;
function registerEvents5() {
  registerTwoPhaseEvent("onScrollEnd", [
    "scroll",
    "scrollend",
    "touchstart",
    "touchcancel",
    "touchend",
    "mousedown",
    "mouseup"
  ]);
}
function manualDispatchScrollEndEvent(inst, nativeEvent, target) {
  let dispatchQueue = [], listeners = accumulateTwoPhaseListeners(inst, "onScrollEnd");
  if (listeners.length > 0) {
    let event = new SyntheticUIEvent(
      "onScrollEnd",
      "scrollend",
      null,
      nativeEvent,
      // This will be the "scroll" event.
      target
    );
    dispatchQueue.push({ event, listeners });
  }
  batchedUpdates2(runEventInBatch2, dispatchQueue);
}
function runEventInBatch2(dispatchQueue) {
  processDispatchQueue(dispatchQueue, 0);
}
function fireScrollEnd(targetInst, nativeEvent, nativeEventTarget) {
  if (clearScrollEndTimer(nativeEventTarget), isMouseDown || isTouchStarted) {
    debounceScrollEnd(targetInst, nativeEvent, nativeEventTarget);
    return;
  }
  manualDispatchScrollEndEvent(targetInst, nativeEvent, nativeEventTarget);
}
var DEBOUNCE_TIMEOUT = 200;
function debounceScrollEnd(targetInst, nativeEvent, nativeEventTarget) {
  let existingTimer = getScrollEndTimer(nativeEventTarget);
  if (existingTimer != null && clearTimeout(existingTimer), targetInst !== null) {
    let newTimer = setTimeout(
      fireScrollEnd.bind(null, targetInst, nativeEvent, nativeEventTarget),
      DEBOUNCE_TIMEOUT
    );
    setScrollEndTimer(nativeEventTarget, newTimer);
  }
}
function extractEvents7(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  if (!!1)
    return;
  let inCapturePhase = (eventSystemFlags & 4) !== 0;
  if (domEventName !== "scrollend") {
    if (!isScrollEndEventSupported && inCapturePhase)
      switch (domEventName) {
        case "scroll": {
          nativeEventTarget !== null && debounceScrollEnd(targetInst, nativeEvent, nativeEventTarget);
          break;
        }
        case "touchstart": {
          isTouchStarted = !0;
          break;
        }
        case "touchcancel":
        case "touchend": {
          isTouchStarted = !1;
          break;
        }
        case "mousedown": {
          isMouseDown = !0;
          break;
        }
        case "mouseup": {
          isMouseDown = !1;
          break;
        }
      }
    return;
  }
  if (!isScrollEndEventSupported && nativeEventTarget !== null) {
    let existingTimer = getScrollEndTimer(nativeEventTarget);
    if (existingTimer != null)
      clearTimeout(existingTimer), clearScrollEndTimer(nativeEventTarget);
    else
      return;
  }
  let listeners = accumulateSinglePhaseListeners(
    targetInst,
    "onScrollEnd",
    "scrollend",
    inCapturePhase,
    !inCapturePhase,
    nativeEvent
  );
  if (listeners.length > 0) {
    let event = new SyntheticUIEvent(
      "onScrollEnd",
      "scrollend",
      null,
      nativeEvent,
      nativeEventTarget
    );
    dispatchQueue.push({ event, listeners });
  }
}

// ../facebook/react/packages/react-dom-bindings/src/events/DOMPluginEventSystem.js
registerSimpleEvents();
registerEvents3();
registerEvents2();
registerEvents4();
registerEvents();
!1;
function extractEvents8(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget, eventSystemFlags, targetContainer) {
  extractEvents5(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget,
    eventSystemFlags,
    targetContainer
  ), (eventSystemFlags & 7) === 0 && (extractEvents3(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget,
    eventSystemFlags,
    targetContainer
  ), extractEvents2(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget,
    eventSystemFlags,
    targetContainer
  ), extractEvents4(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget,
    eventSystemFlags,
    targetContainer
  ), extractEvents(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget,
    eventSystemFlags,
    targetContainer
  ), extractEvents6(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget,
    eventSystemFlags,
    targetContainer
  )), !1;
}
var mediaEventTypes = [
  "abort",
  "canplay",
  "canplaythrough",
  "durationchange",
  "emptied",
  "encrypted",
  "ended",
  "error",
  "loadeddata",
  "loadedmetadata",
  "loadstart",
  "pause",
  "play",
  "playing",
  "progress",
  "ratechange",
  "resize",
  "seeked",
  "seeking",
  "stalled",
  "suspend",
  "timeupdate",
  "volumechange",
  "waiting"
], nonDelegatedEvents = /* @__PURE__ */ new Set([
  "beforetoggle",
  "cancel",
  "close",
  "invalid",
  "load",
  "scroll",
  "scrollend",
  "toggle",
  // In order to reduce bytes, we insert the above array of media events
  // into this Set. Note: the "error" event isn't an exclusive media event,
  // and can occur on other elements too. Rather than duplicate that event,
  // we just take it from the media events array.
  ...mediaEventTypes
]);
function executeDispatch(event, listener, currentTarget) {
  event.currentTarget = currentTarget;
  try {
    listener(event);
  } catch (error) {
    reportGlobalError_default(error);
  }
  event.currentTarget = null;
}
function processDispatchQueueItemsInOrder(event, dispatchListeners, inCapturePhase) {
  let previousInstance;
  if (inCapturePhase)
    for (let i = dispatchListeners.length - 1; i >= 0; i--) {
      let { instance, currentTarget, listener } = dispatchListeners[i];
      if (instance !== previousInstance && event.isPropagationStopped())
        return;
      executeDispatch(event, listener, currentTarget), previousInstance = instance;
    }
  else
    for (let i = 0; i < dispatchListeners.length; i++) {
      let { instance, currentTarget, listener } = dispatchListeners[i];
      if (instance !== previousInstance && event.isPropagationStopped())
        return;
      executeDispatch(event, listener, currentTarget), previousInstance = instance;
    }
}
function processDispatchQueue(dispatchQueue, eventSystemFlags) {
  let inCapturePhase = (eventSystemFlags & 4) !== 0;
  for (let i = 0; i < dispatchQueue.length; i++) {
    let { event, listeners } = dispatchQueue[i];
    processDispatchQueueItemsInOrder(event, listeners, inCapturePhase);
  }
}
function dispatchEventsForPlugins(domEventName, eventSystemFlags, nativeEvent, targetInst, targetContainer) {
  let nativeEventTarget = getEventTarget_default(nativeEvent), dispatchQueue = [];
  extractEvents8(
    dispatchQueue,
    domEventName,
    targetInst,
    nativeEvent,
    nativeEventTarget,
    eventSystemFlags,
    targetContainer
  ), processDispatchQueue(dispatchQueue, eventSystemFlags);
}
function listenToNonDelegatedEvent(domEventName, targetElement) {
  let isCapturePhaseListener = !1, listenerSet = getEventListenerSet(targetElement), listenerSetKey = getListenerSetKey(
    domEventName,
    isCapturePhaseListener
  );
  listenerSet.has(listenerSetKey) || (addTrappedEventListener(
    targetElement,
    domEventName,
    2,
    isCapturePhaseListener
  ), listenerSet.add(listenerSetKey));
}
function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
  let eventSystemFlags = 0;
  isCapturePhaseListener && (eventSystemFlags |= 4), addTrappedEventListener(
    target,
    domEventName,
    eventSystemFlags,
    isCapturePhaseListener
  );
}
var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
function listenToAllSupportedEvents(rootContainerElement) {
  if (!rootContainerElement[listeningMarker]) {
    rootContainerElement[listeningMarker] = !0, allNativeEvents.forEach((domEventName) => {
      domEventName !== "selectionchange" && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, !1, rootContainerElement), listenToNativeEvent(domEventName, !0, rootContainerElement));
    });
    let ownerDocument = rootContainerElement.nodeType === 9 ? rootContainerElement : rootContainerElement.ownerDocument;
    ownerDocument !== null && (ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = !0, listenToNativeEvent("selectionchange", !1, ownerDocument)));
  }
}
function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener, isDeferredListenerForLegacyFBSupport) {
  let listener = createEventListenerWrapperWithPriority(
    targetContainer,
    domEventName,
    eventSystemFlags
  ), isPassiveListener;
  passiveBrowserEventsSupported && (domEventName === "touchstart" || domEventName === "touchmove" || domEventName === "wheel") && (isPassiveListener = !0), targetContainer = targetContainer;
  let unsubscribeListener;
  if (!1) {
    let originalListener = listener;
    listener = function(...p) {
      return removeEventListener(
        targetContainer,
        domEventName,
        unsubscribeListener,
        isCapturePhaseListener
      ), originalListener.apply(this, p);
    };
  }
  isCapturePhaseListener ? isPassiveListener !== void 0 ? unsubscribeListener = addEventCaptureListenerWithPassiveFlag(
    targetContainer,
    domEventName,
    listener,
    isPassiveListener
  ) : unsubscribeListener = addEventCaptureListener(
    targetContainer,
    domEventName,
    listener
  ) : isPassiveListener !== void 0 ? unsubscribeListener = addEventBubbleListenerWithPassiveFlag(
    targetContainer,
    domEventName,
    listener,
    isPassiveListener
  ) : unsubscribeListener = addEventBubbleListener(
    targetContainer,
    domEventName,
    listener
  );
}
function deferClickToDocumentForLegacyFBSupport(domEventName, targetContainer) {
  addTrappedEventListener(
    targetContainer,
    domEventName,
    16,
    !1,
    !0
  );
}
function isMatchingRootContainer(grandContainer, targetContainer) {
  return grandContainer === targetContainer || !!0 && grandContainer.nodeType === 8 && grandContainer.parentNode === targetContainer;
}
function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst, targetContainer) {
  let ancestorInst = targetInst;
  if ((eventSystemFlags & 1) === 0 && (eventSystemFlags & 2) === 0) {
    let targetContainerNode = targetContainer;
    if (!1) {
      deferClickToDocumentForLegacyFBSupport(domEventName, targetContainer);
      return;
    }
    if (targetInst !== null) {
      let node = targetInst;
      mainLoop: for (; ; ) {
        if (node === null)
          return;
        let nodeTag = node.tag;
        if (nodeTag === 3 || nodeTag === 4) {
          let container = node.stateNode.containerInfo;
          if (isMatchingRootContainer(container, targetContainerNode))
            break;
          if (nodeTag === 4) {
            let grandNode = node.return;
            for (; grandNode !== null; ) {
              let grandTag = grandNode.tag;
              if (grandTag === 3 || grandTag === 4) {
                let grandContainer = grandNode.stateNode.containerInfo;
                if (isMatchingRootContainer(grandContainer, targetContainerNode))
                  return;
              }
              grandNode = grandNode.return;
            }
          }
          for (; container !== null; ) {
            let parentNode = getClosestInstanceFromNode(container);
            if (parentNode === null)
              return;
            let parentTag = parentNode.tag;
            if (parentTag === 5 || parentTag === 6 || parentTag === 26 || parentTag === 27) {
              node = ancestorInst = parentNode;
              continue mainLoop;
            }
            container = container.parentNode;
          }
        }
        node = node.return;
      }
    }
  }
  batchedUpdates2(
    () => dispatchEventsForPlugins(
      domEventName,
      eventSystemFlags,
      nativeEvent,
      ancestorInst,
      targetContainer
    )
  );
}
function createDispatchListener(instance, listener, currentTarget) {
  return {
    instance,
    listener,
    currentTarget
  };
}
function accumulateSinglePhaseListeners(targetFiber, reactName, nativeEventType, inCapturePhase, accumulateTargetOnly, nativeEvent) {
  let captureName = reactName !== null ? reactName + "Capture" : null, reactEventName = inCapturePhase ? captureName : reactName, listeners = [], instance = targetFiber, lastHostComponent = null;
  for (; instance !== null; ) {
    let { stateNode, tag } = instance;
    if ((tag === 5 || tag === 26 || tag === 27) && stateNode !== null) {
      if (lastHostComponent = stateNode, !1) {
        let eventHandlerListeners = getEventHandlerListeners(lastHostComponent);
        eventHandlerListeners !== null && eventHandlerListeners.forEach((entry) => {
          entry.type === nativeEventType && entry.capture === inCapturePhase && listeners.push(
            createDispatchListener(
              instance,
              entry.callback,
              lastHostComponent
            )
          );
        });
      }
      if (reactEventName !== null) {
        let listener = getListener(instance, reactEventName);
        listener != null && listeners.push(
          createDispatchListener(instance, listener, lastHostComponent)
        );
      }
    } else if (!1) {
      let eventHandlerListeners = getEventHandlerListeners(stateNode);
      eventHandlerListeners !== null && eventHandlerListeners.forEach((entry) => {
        entry.type === nativeEventType && entry.capture === inCapturePhase && listeners.push(
          createDispatchListener(
            instance,
            entry.callback,
            lastHostComponent
          )
        );
      });
    }
    if (accumulateTargetOnly)
      break;
    if (!1) {
      let detachedInterceptFiber = nativeEvent._detachedInterceptFiber;
      detachedInterceptFiber !== null && (detachedInterceptFiber === instance || detachedInterceptFiber === instance.alternate) && (listeners = []);
    }
    instance = instance.return;
  }
  return listeners;
}
function accumulateTwoPhaseListeners(targetFiber, reactName) {
  let captureName = reactName + "Capture", listeners = [], instance = targetFiber;
  for (; instance !== null; ) {
    let { stateNode, tag } = instance;
    if ((tag === 5 || tag === 26 || tag === 27) && stateNode !== null) {
      let currentTarget = stateNode, captureListener = getListener(instance, captureName);
      captureListener != null && listeners.unshift(
        createDispatchListener(instance, captureListener, currentTarget)
      );
      let bubbleListener = getListener(instance, reactName);
      bubbleListener != null && listeners.push(
        createDispatchListener(instance, bubbleListener, currentTarget)
      );
    }
    if (instance.tag === 3)
      return listeners;
    instance = instance.return;
  }
  return [];
}
function getParent(inst) {
  if (inst === null)
    return null;
  do
    inst = inst.return;
  while (inst && inst.tag !== 5 && inst.tag !== 27);
  return inst || null;
}
function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
  let registrationName = event._reactName, listeners = [], instance = target;
  for (; instance !== null && instance !== common; ) {
    let { alternate, stateNode, tag } = instance;
    if (alternate !== null && alternate === common)
      break;
    if ((tag === 5 || tag === 26 || tag === 27) && stateNode !== null) {
      let currentTarget = stateNode;
      if (inCapturePhase) {
        let captureListener = getListener(instance, registrationName);
        captureListener != null && listeners.unshift(
          createDispatchListener(instance, captureListener, currentTarget)
        );
      } else if (!inCapturePhase) {
        let bubbleListener = getListener(instance, registrationName);
        bubbleListener != null && listeners.push(
          createDispatchListener(instance, bubbleListener, currentTarget)
        );
      }
    }
    instance = instance.return;
  }
  listeners.length !== 0 && dispatchQueue.push({ event, listeners });
}
function accumulateEnterLeaveTwoPhaseListeners(dispatchQueue, leaveEvent, enterEvent, from, to) {
  let common = from && to ? getLowestCommonAncestor(from, to, getParent) : null;
  from !== null && accumulateEnterLeaveListenersForEvent(
    dispatchQueue,
    leaveEvent,
    from,
    common,
    !1
  ), to !== null && enterEvent !== null && accumulateEnterLeaveListenersForEvent(
    dispatchQueue,
    enterEvent,
    to,
    common,
    !0
  );
}
function accumulateEventHandleNonManagedNodeListeners(reactEventType, currentTarget, inCapturePhase) {
  let listeners = [], eventListeners = getEventHandlerListeners(currentTarget);
  return eventListeners !== null && eventListeners.forEach((entry) => {
    entry.type === reactEventType && entry.capture === inCapturePhase && listeners.push(
      createDispatchListener(null, entry.callback, currentTarget)
    );
  }), listeners;
}
function getListenerSetKey(domEventName, capture) {
  return `${domEventName}__${capture ? "capture" : "bubble"}`;
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMComponent.js
var NORMALIZE_NEWLINES_REGEX = /\r\n?/g, NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
function normalizeMarkupForTextOrAttribute(markup) {
  return (typeof markup == "string" ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, `
`).replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
}
function checkForUnmatchedText(serverText, clientText) {
  let normalizedClientText = normalizeMarkupForTextOrAttribute(clientText);
  return normalizeMarkupForTextOrAttribute(serverText) === normalizedClientText;
}
function trapClickOnNonInteractiveElement(node) {
  node.onclick = noop;
}
function clearClickListener(node) {
  node.onclick === noop && (node.onclick = null);
}
var xlinkNamespace = "http://www.w3.org/1999/xlink", xmlNamespace = "http://www.w3.org/XML/1998/namespace";
function setProp(domElement, tag, key, value, props, prevValue) {
  switch (key) {
    case "children": {
      if (typeof value == "string")
        tag !== "body" && (tag !== "textarea" || value !== "") && setTextContent_default(domElement, value);
      else if (typeof value == "number" || typeof value == "bigint")
        tag !== "body" && setTextContent_default(domElement, "" + value);
      else
        return;
      break;
    }
    // These are very common props and therefore are in the beginning of the switch.
    // TODO: aria-label is a very common prop but allows booleans so is not like the others
    // but should ideally go in this list too.
    case "className":
      setValueForKnownAttribute(domElement, "class", value);
      break;
    case "tabIndex":
      setValueForKnownAttribute(domElement, "tabindex", value);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height": {
      setValueForKnownAttribute(domElement, key, value);
      break;
    }
    case "style": {
      setValueForStyles(domElement, value, prevValue);
      return;
    }
    // These attributes accept URLs. These must not allow javascript: URLS.
    case "data":
      if (tag !== "object") {
        setValueForKnownAttribute(domElement, "data", value);
        break;
      }
    // fallthrough
    case "src":
      if (!1)
        try {
          setSrcObject(domElement, tag, value);
          break;
        } catch {
        }
    case "href": {
      if (value === "" && // <a href=""> is fine for "reload" links.
      !(tag === "a" && key === "href")) {
        domElement.removeAttribute(key);
        break;
      }
      if (value == null || typeof value == "function" || typeof value == "symbol" || typeof value == "boolean") {
        domElement.removeAttribute(key);
        break;
      }
      let sanitizedValue = sanitizeURL_default(
        value
      );
      domElement.setAttribute(key, sanitizedValue);
      break;
    }
    case "action":
    case "formAction": {
      if (typeof value == "function") {
        domElement.setAttribute(
          key,
          // eslint-disable-next-line no-script-url
          "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
        );
        break;
      } else typeof prevValue == "function" && (key === "formAction" ? (tag !== "input" && setProp(domElement, tag, "name", props.name, props, null), setProp(
        domElement,
        tag,
        "formEncType",
        props.formEncType,
        props,
        null
      ), setProp(domElement, tag, "formMethod", props.formMethod, props, null), setProp(domElement, tag, "formTarget", props.formTarget, props, null)) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
      if (value == null || typeof value == "symbol" || typeof value == "boolean") {
        domElement.removeAttribute(key);
        break;
      }
      let sanitizedValue = sanitizeURL_default(
        value
      );
      domElement.setAttribute(key, sanitizedValue);
      break;
    }
    case "onClick": {
      value != null && trapClickOnNonInteractiveElement(domElement);
      return;
    }
    case "onScroll": {
      value != null && listenToNonDelegatedEvent("scroll", domElement);
      return;
    }
    case "onScrollEnd": {
      value != null && (listenToNonDelegatedEvent("scrollend", domElement), !1);
      return;
    }
    case "dangerouslySetInnerHTML": {
      if (value != null) {
        if (typeof value != "object" || !("__html" in value))
          throw new Error(
            "`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information."
          );
        let nextHtml = value.__html;
        if (nextHtml != null) {
          if (props.children != null)
            throw new Error(
              "Can only set one of `children` or `props.dangerouslySetInnerHTML`."
            );
          prevValue?.__html !== nextHtml && (domElement.innerHTML = nextHtml);
        }
      }
      break;
    }
    // Note: `option.selected` is not updated if `select.multiple` is
    // disabled with `removeAttribute`. We have special logic for handling this.
    case "multiple": {
      domElement.multiple = value && typeof value != "function" && typeof value != "symbol";
      break;
    }
    case "muted": {
      domElement.muted = value && typeof value != "function" && typeof value != "symbol";
      break;
    }
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
    case "defaultValue":
    // Reserved
    case "defaultChecked":
    case "innerHTML":
    case "ref":
      break;
    case "autoFocus":
      break;
    case "xlinkHref": {
      if (value == null || typeof value == "function" || typeof value == "boolean" || typeof value == "symbol") {
        domElement.removeAttribute("xlink:href");
        break;
      }
      let sanitizedValue = sanitizeURL_default(
        value
      );
      domElement.setAttributeNS(xlinkNamespace, "xlink:href", sanitizedValue);
      break;
    }
    case "contentEditable":
    case "spellCheck":
    case "draggable":
    case "value":
    case "autoReverse":
    case "externalResourcesRequired":
    case "focusable":
    case "preserveAlpha": {
      value != null && typeof value != "function" && typeof value != "symbol" ? domElement.setAttribute(
        key,
        value
      ) : domElement.removeAttribute(key);
      break;
    }
    // Boolean
    case "inert":
    // Fallthrough for boolean props that don't have a warning for empty strings.
    case "allowFullScreen":
    case "async":
    case "autoPlay":
    case "controls":
    case "credentialless":
    case "default":
    case "defer":
    case "disabled":
    case "disablePictureInPicture":
    case "disableRemotePlayback":
    case "formNoValidate":
    case "hidden":
    case "loop":
    case "noModule":
    case "noValidate":
    case "open":
    case "playsInline":
    case "readOnly":
    case "required":
    case "reversed":
    case "scoped":
    case "seamless":
    case "itemScope": {
      value && typeof value != "function" && typeof value != "symbol" ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
      break;
    }
    // Overloaded Boolean
    case "capture":
    case "download": {
      value === !0 ? domElement.setAttribute(key, "") : value !== !1 && value != null && typeof value != "function" && typeof value != "symbol" ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
      break;
    }
    case "cols":
    case "rows":
    case "size":
    case "span": {
      value != null && typeof value != "function" && typeof value != "symbol" && !isNaN(value) && value >= 1 ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
      break;
    }
    case "rowSpan":
    case "start": {
      value != null && typeof value != "function" && typeof value != "symbol" && !isNaN(value) ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
      break;
    }
    case "popover":
      listenToNonDelegatedEvent("beforetoggle", domElement), listenToNonDelegatedEvent("toggle", domElement), setValueForAttribute(domElement, "popover", value);
      break;
    case "xlinkActuate":
      setValueForNamespacedAttribute(
        domElement,
        xlinkNamespace,
        "xlink:actuate",
        value
      );
      break;
    case "xlinkArcrole":
      setValueForNamespacedAttribute(
        domElement,
        xlinkNamespace,
        "xlink:arcrole",
        value
      );
      break;
    case "xlinkRole":
      setValueForNamespacedAttribute(
        domElement,
        xlinkNamespace,
        "xlink:role",
        value
      );
      break;
    case "xlinkShow":
      setValueForNamespacedAttribute(
        domElement,
        xlinkNamespace,
        "xlink:show",
        value
      );
      break;
    case "xlinkTitle":
      setValueForNamespacedAttribute(
        domElement,
        xlinkNamespace,
        "xlink:title",
        value
      );
      break;
    case "xlinkType":
      setValueForNamespacedAttribute(
        domElement,
        xlinkNamespace,
        "xlink:type",
        value
      );
      break;
    case "xmlBase":
      setValueForNamespacedAttribute(
        domElement,
        xmlNamespace,
        "xml:base",
        value
      );
      break;
    case "xmlLang":
      setValueForNamespacedAttribute(
        domElement,
        xmlNamespace,
        "xml:lang",
        value
      );
      break;
    case "xmlSpace":
      setValueForNamespacedAttribute(
        domElement,
        xmlNamespace,
        "xml:space",
        value
      );
      break;
    // Properties that should not be allowed on custom elements.
    case "is": {
      setValueForAttribute(domElement, "is", value);
      break;
    }
    case "innerText":
    case "textContent":
      return;
    // Fall through
    default: {
      if (key.length > 2 && (key[0] === "o" || key[0] === "O") && (key[1] === "n" || key[1] === "N"))
        return;
      {
        let attributeName = getAttributeAlias_default(key);
        setValueForAttribute(domElement, attributeName, value);
      }
    }
  }
  trackHostMutation();
}
function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
  switch (key) {
    case "style": {
      setValueForStyles(domElement, value, prevValue);
      return;
    }
    case "dangerouslySetInnerHTML": {
      if (value != null) {
        if (typeof value != "object" || !("__html" in value))
          throw new Error(
            "`props.dangerouslySetInnerHTML` must be in the form `{__html: ...}`. Please visit https://react.dev/link/dangerously-set-inner-html for more information."
          );
        let nextHtml = value.__html;
        if (nextHtml != null) {
          if (props.children != null)
            throw new Error(
              "Can only set one of `children` or `props.dangerouslySetInnerHTML`."
            );
          prevValue?.__html !== nextHtml && (domElement.innerHTML = nextHtml);
        }
      }
      break;
    }
    case "children": {
      if (typeof value == "string")
        setTextContent_default(domElement, value);
      else if (typeof value == "number" || typeof value == "bigint")
        setTextContent_default(domElement, "" + value);
      else
        return;
      break;
    }
    case "onScroll": {
      value != null && listenToNonDelegatedEvent("scroll", domElement);
      return;
    }
    case "onScrollEnd": {
      value != null && (listenToNonDelegatedEvent("scrollend", domElement), !1);
      return;
    }
    case "onClick": {
      value != null && trapClickOnNonInteractiveElement(domElement);
      return;
    }
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
    case "innerHTML":
    case "ref":
      return;
    case "innerText":
    // Properties
    case "textContent":
      return;
    // Fall through
    default: {
      if (registrationNameDependencies.hasOwnProperty(key))
        return;
      setValueForPropertyOnCustomComponent(domElement, key, value);
      return;
    }
  }
  trackHostMutation();
}
function setInitialProperties(domElement, tag, props) {
  switch (tag) {
    case "div":
    case "span":
    case "svg":
    case "path":
    case "a":
    case "g":
    case "p":
    case "li":
      break;
    // img tags previously were implemented as void elements with non delegated events however Safari (and possibly Firefox)
    // begin fetching the image as soon as the `src` or `srcSet` property is set and if we set these before other properties
    // that can modify the request (such as crossorigin) or the resource fetch (such as sizes) then the browser will load
    // the wrong thing or load more than one thing. This implementation ensures src and srcSet are set on the instance last
    case "img": {
      listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
      let hasSrc = !1, hasSrcSet = !1;
      for (let propKey in props) {
        if (!props.hasOwnProperty(propKey))
          continue;
        let propValue = props[propKey];
        if (propValue != null)
          switch (propKey) {
            case "src":
              hasSrc = !0;
              break;
            case "srcSet":
              hasSrcSet = !0;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              throw new Error(
                `${tag} is a void element tag and must neither have \`children\` nor use \`dangerouslySetInnerHTML\`.`
              );
            // defaultChecked and defaultValue are ignored by setProp
            default:
              setProp(domElement, tag, propKey, propValue, props, null);
          }
      }
      hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null), hasSrc && setProp(domElement, tag, "src", props.src, props, null);
      return;
    }
    case "input": {
      listenToNonDelegatedEvent("invalid", domElement);
      let name = null, type = null, value = null, defaultValue = null, checked = null, defaultChecked = null;
      for (let propKey in props) {
        if (!props.hasOwnProperty(propKey))
          continue;
        let propValue = props[propKey];
        if (propValue != null)
          switch (propKey) {
            case "name": {
              name = propValue;
              break;
            }
            case "type": {
              type = propValue;
              break;
            }
            case "checked": {
              checked = propValue;
              break;
            }
            case "defaultChecked": {
              defaultChecked = propValue;
              break;
            }
            case "value": {
              value = propValue;
              break;
            }
            case "defaultValue": {
              defaultValue = propValue;
              break;
            }
            case "children":
            case "dangerouslySetInnerHTML": {
              if (propValue != null)
                throw new Error(
                  `${tag} is a void element tag and must neither have \`children\` nor use \`dangerouslySetInnerHTML\`.`
                );
              break;
            }
            default:
              setProp(domElement, tag, propKey, propValue, props, null);
          }
      }
      initInput(
        domElement,
        value,
        defaultValue,
        checked,
        defaultChecked,
        type,
        name,
        !1
      );
      return;
    }
    case "select": {
      listenToNonDelegatedEvent("invalid", domElement);
      let value = null, defaultValue = null, multiple = null;
      for (let propKey in props) {
        if (!props.hasOwnProperty(propKey))
          continue;
        let propValue = props[propKey];
        if (propValue != null)
          switch (propKey) {
            case "value": {
              value = propValue;
              break;
            }
            case "defaultValue": {
              defaultValue = propValue;
              break;
            }
            case "multiple":
              multiple = propValue;
            // Fallthrough
            default:
              setProp(domElement, tag, propKey, propValue, props, null);
          }
      }
      initSelect(domElement, value, defaultValue, multiple);
      return;
    }
    case "textarea": {
      listenToNonDelegatedEvent("invalid", domElement);
      let value = null, defaultValue = null, children = null;
      for (let propKey in props) {
        if (!props.hasOwnProperty(propKey))
          continue;
        let propValue = props[propKey];
        if (propValue != null)
          switch (propKey) {
            case "value": {
              value = propValue;
              break;
            }
            case "defaultValue": {
              defaultValue = propValue;
              break;
            }
            case "children": {
              children = propValue;
              break;
            }
            case "dangerouslySetInnerHTML": {
              if (propValue != null)
                throw new Error(
                  "`dangerouslySetInnerHTML` does not make sense on <textarea>."
                );
              break;
            }
            default:
              setProp(domElement, tag, propKey, propValue, props, null);
          }
      }
      initTextarea(domElement, value, defaultValue, children);
      return;
    }
    case "option": {
      for (let propKey in props) {
        if (!props.hasOwnProperty(propKey))
          continue;
        let propValue = props[propKey];
        propValue != null && (propKey === "selected" ? domElement.selected = propValue && typeof propValue != "function" && typeof propValue != "symbol" : setProp(domElement, tag, propKey, propValue, props, null));
      }
      return;
    }
    case "dialog": {
      listenToNonDelegatedEvent("beforetoggle", domElement), listenToNonDelegatedEvent("toggle", domElement), listenToNonDelegatedEvent("cancel", domElement), listenToNonDelegatedEvent("close", domElement);
      break;
    }
    case "iframe":
    case "object": {
      listenToNonDelegatedEvent("load", domElement);
      break;
    }
    case "video":
    case "audio": {
      for (let i = 0; i < mediaEventTypes.length; i++)
        listenToNonDelegatedEvent(mediaEventTypes[i], domElement);
      break;
    }
    case "image": {
      listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
      break;
    }
    case "details": {
      listenToNonDelegatedEvent("toggle", domElement);
      break;
    }
    case "embed":
    case "source":
    case "link":
      listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
    case "area":
    case "base":
    case "br":
    case "col":
    case "hr":
    case "keygen":
    case "meta":
    case "param":
    case "track":
    case "wbr":
    case "menuitem": {
      for (let propKey in props) {
        if (!props.hasOwnProperty(propKey))
          continue;
        let propValue = props[propKey];
        if (propValue != null)
          switch (propKey) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw new Error(
                `${tag} is a void element tag and must neither have \`children\` nor use \`dangerouslySetInnerHTML\`.`
              );
            // defaultChecked and defaultValue are ignored by setProp
            default:
              setProp(domElement, tag, propKey, propValue, props, null);
          }
      }
      return;
    }
    default:
      if (isCustomElement_default(tag, props)) {
        for (let propKey in props) {
          if (!props.hasOwnProperty(propKey))
            continue;
          let propValue = props[propKey];
          propValue !== void 0 && setPropOnCustomElement(
            domElement,
            tag,
            propKey,
            propValue,
            props,
            void 0
          );
        }
        return;
      }
  }
  for (let propKey in props) {
    if (!props.hasOwnProperty(propKey))
      continue;
    let propValue = props[propKey];
    propValue != null && setProp(domElement, tag, propKey, propValue, props, null);
  }
}
var emptyProps = {};
function clearSingletonProperties(domElement, tag, props) {
  for (let propKey in props) {
    let propValue = props[propKey];
    props.hasOwnProperty(propKey) && propValue != null && setProp(domElement, tag, propKey, null, emptyProps, propValue);
  }
}
function updateProperties(domElement, tag, lastProps, nextProps) {
  switch (tag) {
    case "div":
    case "span":
    case "svg":
    case "path":
    case "a":
    case "g":
    case "p":
    case "li":
      break;
    case "input": {
      let name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
      for (let propKey in lastProps) {
        let lastProp = lastProps[propKey];
        if (lastProps.hasOwnProperty(propKey) && lastProp != null)
          switch (propKey) {
            case "checked":
              break;
            case "value":
              break;
            case "defaultValue":
              lastDefaultValue = lastProp;
            // defaultChecked and defaultValue are ignored by setProp
            // Fallthrough
            default:
              nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
          }
      }
      for (let propKey in nextProps) {
        let nextProp = nextProps[propKey], lastProp = lastProps[propKey];
        if (nextProps.hasOwnProperty(propKey) && (nextProp != null || lastProp != null))
          switch (propKey) {
            case "type": {
              nextProp !== lastProp && trackHostMutation(), type = nextProp;
              break;
            }
            case "name": {
              nextProp !== lastProp && trackHostMutation(), name = nextProp;
              break;
            }
            case "checked": {
              nextProp !== lastProp && trackHostMutation(), checked = nextProp;
              break;
            }
            case "defaultChecked": {
              nextProp !== lastProp && trackHostMutation(), defaultChecked = nextProp;
              break;
            }
            case "value": {
              nextProp !== lastProp && trackHostMutation(), value = nextProp;
              break;
            }
            case "defaultValue": {
              nextProp !== lastProp && trackHostMutation(), defaultValue = nextProp;
              break;
            }
            case "children":
            case "dangerouslySetInnerHTML": {
              if (nextProp != null)
                throw new Error(
                  `${tag} is a void element tag and must neither have \`children\` nor use \`dangerouslySetInnerHTML\`.`
                );
              break;
            }
            default:
              nextProp !== lastProp && setProp(
                domElement,
                tag,
                propKey,
                nextProp,
                nextProps,
                lastProp
              );
          }
      }
      updateInput(
        domElement,
        value,
        defaultValue,
        lastDefaultValue,
        checked,
        defaultChecked,
        type,
        name
      );
      return;
    }
    case "select": {
      let value = null, defaultValue = null, multiple = null, wasMultiple = null;
      for (let propKey in lastProps) {
        let lastProp = lastProps[propKey];
        if (lastProps.hasOwnProperty(propKey) && lastProp != null)
          switch (propKey) {
            case "value":
              break;
            // defaultValue are ignored by setProp
            case "multiple":
              wasMultiple = lastProp;
            // Fallthrough
            default:
              nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
          }
      }
      for (let propKey in nextProps) {
        let nextProp = nextProps[propKey], lastProp = lastProps[propKey];
        if (nextProps.hasOwnProperty(propKey) && (nextProp != null || lastProp != null))
          switch (propKey) {
            case "value": {
              nextProp !== lastProp && trackHostMutation(), value = nextProp;
              break;
            }
            case "defaultValue": {
              nextProp !== lastProp && trackHostMutation(), defaultValue = nextProp;
              break;
            }
            case "multiple":
              nextProp !== lastProp && trackHostMutation(), multiple = nextProp;
            // Fallthrough
            default:
              nextProp !== lastProp && setProp(
                domElement,
                tag,
                propKey,
                nextProp,
                nextProps,
                lastProp
              );
          }
      }
      updateSelect(domElement, value, defaultValue, multiple, wasMultiple);
      return;
    }
    case "textarea": {
      let value = null, defaultValue = null;
      for (let propKey in lastProps) {
        let lastProp = lastProps[propKey];
        if (lastProps.hasOwnProperty(propKey) && lastProp != null && !nextProps.hasOwnProperty(propKey))
          switch (propKey) {
            case "value":
              break;
            case "children":
              break;
            // defaultValue is ignored by setProp
            default:
              setProp(domElement, tag, propKey, null, nextProps, lastProp);
          }
      }
      for (let propKey in nextProps) {
        let nextProp = nextProps[propKey], lastProp = lastProps[propKey];
        if (nextProps.hasOwnProperty(propKey) && (nextProp != null || lastProp != null))
          switch (propKey) {
            case "value": {
              nextProp !== lastProp && trackHostMutation(), value = nextProp;
              break;
            }
            case "defaultValue": {
              nextProp !== lastProp && trackHostMutation(), defaultValue = nextProp;
              break;
            }
            case "children":
              break;
            case "dangerouslySetInnerHTML": {
              if (nextProp != null)
                throw new Error(
                  "`dangerouslySetInnerHTML` does not make sense on <textarea>."
                );
              break;
            }
            default:
              nextProp !== lastProp && setProp(
                domElement,
                tag,
                propKey,
                nextProp,
                nextProps,
                lastProp
              );
          }
      }
      updateTextarea(domElement, value, defaultValue);
      return;
    }
    case "option": {
      for (let propKey in lastProps) {
        let lastProp = lastProps[propKey];
        lastProps.hasOwnProperty(propKey) && lastProp != null && !nextProps.hasOwnProperty(propKey) && (propKey === "selected" ? domElement.selected = !1 : setProp(domElement, tag, propKey, null, nextProps, lastProp));
      }
      for (let propKey in nextProps) {
        let nextProp = nextProps[propKey], lastProp = lastProps[propKey];
        nextProps.hasOwnProperty(propKey) && nextProp !== lastProp && (nextProp != null || lastProp != null) && (propKey === "selected" ? (nextProp !== lastProp && trackHostMutation(), domElement.selected = nextProp && typeof nextProp != "function" && typeof nextProp != "symbol") : setProp(domElement, tag, propKey, nextProp, nextProps, lastProp));
      }
      return;
    }
    case "img":
    case "link":
    case "area":
    case "base":
    case "br":
    case "col":
    case "embed":
    case "hr":
    case "keygen":
    case "meta":
    case "param":
    case "source":
    case "track":
    case "wbr":
    case "menuitem": {
      for (let propKey in lastProps) {
        let lastProp = lastProps[propKey];
        lastProps.hasOwnProperty(propKey) && lastProp != null && !nextProps.hasOwnProperty(propKey) && setProp(domElement, tag, propKey, null, nextProps, lastProp);
      }
      for (let propKey in nextProps) {
        let nextProp = nextProps[propKey], lastProp = lastProps[propKey];
        if (nextProps.hasOwnProperty(propKey) && nextProp !== lastProp && (nextProp != null || lastProp != null))
          switch (propKey) {
            case "children":
            case "dangerouslySetInnerHTML": {
              if (nextProp != null)
                throw new Error(
                  `${tag} is a void element tag and must neither have \`children\` nor use \`dangerouslySetInnerHTML\`.`
                );
              break;
            }
            // defaultChecked and defaultValue are ignored by setProp
            default:
              setProp(domElement, tag, propKey, nextProp, nextProps, lastProp);
          }
      }
      return;
    }
    default:
      if (isCustomElement_default(tag, nextProps)) {
        for (let propKey in lastProps) {
          let lastProp = lastProps[propKey];
          lastProps.hasOwnProperty(propKey) && lastProp !== void 0 && !nextProps.hasOwnProperty(propKey) && setPropOnCustomElement(
            domElement,
            tag,
            propKey,
            void 0,
            nextProps,
            lastProp
          );
        }
        for (let propKey in nextProps) {
          let nextProp = nextProps[propKey], lastProp = lastProps[propKey];
          nextProps.hasOwnProperty(propKey) && nextProp !== lastProp && (nextProp !== void 0 || lastProp !== void 0) && setPropOnCustomElement(
            domElement,
            tag,
            propKey,
            nextProp,
            nextProps,
            lastProp
          );
        }
        return;
      }
  }
  for (let propKey in lastProps) {
    let lastProp = lastProps[propKey];
    lastProps.hasOwnProperty(propKey) && lastProp != null && !nextProps.hasOwnProperty(propKey) && setProp(domElement, tag, propKey, null, nextProps, lastProp);
  }
  for (let propKey in nextProps) {
    let nextProp = nextProps[propKey], lastProp = lastProps[propKey];
    nextProps.hasOwnProperty(propKey) && nextProp !== lastProp && (nextProp != null || lastProp != null) && setProp(domElement, tag, propKey, nextProp, nextProps, lastProp);
  }
}
function hydrateProperties(domElement, tag, props, hostContext) {
  switch (tag) {
    case "dialog":
      listenToNonDelegatedEvent("cancel", domElement), listenToNonDelegatedEvent("close", domElement);
      break;
    case "iframe":
    case "object":
    case "embed":
      listenToNonDelegatedEvent("load", domElement);
      break;
    case "video":
    case "audio":
      for (let i = 0; i < mediaEventTypes.length; i++)
        listenToNonDelegatedEvent(mediaEventTypes[i], domElement);
      break;
    case "source":
      listenToNonDelegatedEvent("error", domElement);
      break;
    case "img":
    case "image":
    case "link":
      listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
      break;
    case "details":
      listenToNonDelegatedEvent("toggle", domElement);
      break;
    case "input":
      listenToNonDelegatedEvent("invalid", domElement), initInput(
        domElement,
        props.value,
        props.defaultValue,
        props.checked,
        props.defaultChecked,
        props.type,
        props.name,
        !0
      );
      break;
    case "option":
      break;
    case "select":
      listenToNonDelegatedEvent("invalid", domElement);
      break;
    case "textarea":
      listenToNonDelegatedEvent("invalid", domElement), initTextarea(
        domElement,
        props.value,
        props.defaultValue,
        props.children
      );
      break;
  }
  let children = props.children;
  return (typeof children == "string" || typeof children == "number" || typeof children == "bigint") && // $FlowFixMe[unsafe-addition] Flow doesn't want us to use `+` operator with string and bigint
  domElement.textContent !== "" + children && props.suppressHydrationWarning !== !0 && !checkForUnmatchedText(domElement.textContent, children) ? !1 : (props.popover != null && (listenToNonDelegatedEvent("beforetoggle", domElement), listenToNonDelegatedEvent("toggle", domElement)), props.onScroll != null && listenToNonDelegatedEvent("scroll", domElement), props.onScrollEnd != null && (listenToNonDelegatedEvent("scrollend", domElement), !1), props.onClick != null && trapClickOnNonInteractiveElement(domElement), !0);
}
function hydrateText(textNode, text, parentProps) {
  return !(textNode.nodeValue !== text && (parentProps === null || parentProps.suppressHydrationWarning !== !0) && !checkForUnmatchedText(textNode.nodeValue, text));
}
function restoreControlledState(domElement, tag, props) {
  switch (tag) {
    case "input":
      restoreControlledInputState(domElement, props);
      return;
    case "textarea":
      restoreControlledTextareaState(domElement, props);
      return;
    case "select":
      restoreControlledSelectState(domElement, props);
      return;
  }
}

// ../facebook/react/packages/react-dom-bindings/src/client/estimateBandwidth.js
function isLikelyStaticResource(initiatorType) {
  switch (initiatorType) {
    case "css":
    case "script":
    case "font":
    case "img":
    case "image":
    case "input":
    case "link":
      return !0;
    default:
      return !1;
  }
}
function estimateBandwidth() {
  if (typeof performance.getEntriesByType == "function") {
    let count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource");
    for (let i = 0; i < resourceEntries.length; i++) {
      let entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
      if (!transferSize || !duration || !isLikelyStaticResource(initiatorType))
        continue;
      let overlappingBytes = 0, parentEndTime = entry.responseEnd, j;
      for (j = i + 1; j < resourceEntries.length; j++) {
        let overlapEntry = resourceEntries[j], overlapStartTime = overlapEntry.startTime;
        if (overlapStartTime > parentEndTime)
          break;
        let overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
        if (!overlapTransferSize || !isLikelyStaticResource(overlapInitiatorType))
          continue;
        let overlapEndTime = overlapEntry.responseEnd, overlapFactor = overlapEndTime < parentEndTime ? 1 : (parentEndTime - overlapStartTime) / (overlapEndTime - overlapStartTime);
        overlappingBytes += overlapTransferSize * overlapFactor;
      }
      i = j - 1;
      let bps = (transferSize + overlappingBytes) * 8 / (entry.duration / 1e3);
      if (bits += bps, count++, count > 10)
        break;
    }
    if (count > 0)
      return bits / count / 1e6;
  }
  if (navigator.connection) {
    let downlink = navigator.connection.downlink;
    if (typeof downlink == "number")
      return downlink;
  }
  return 5;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberConfigWithNoPersistence.js
function shim(...args) {
  throw new Error(
    "The current renderer does not support persistence. This error is likely caused by a bug in React. Please file an issue."
  );
}
var supportsPersistence = !1, cloneInstance = shim, createContainerChildSet = shim, appendChildToContainerChildSet = shim, finalizeContainerChildren = shim, replaceContainerChildren = shim, cloneHiddenInstance = shim, cloneHiddenTextInstance = shim;

// ../facebook/react/packages/react-dom-bindings/src/client/ReactFiberConfigDOM.js
var rendererPackageName = "react-dom", extraDevToolsConfig = null;
var ACTIVITY_START_DATA = "&", ACTIVITY_END_DATA = "/&", SUSPENSE_START_DATA = "$", SUSPENSE_END_DATA = "/$", SUSPENSE_PENDING_START_DATA = "$?", SUSPENSE_QUEUED_START_DATA = "$~", SUSPENSE_FALLBACK_START_DATA = "$!", PREAMBLE_CONTRIBUTION_HTML = "html", PREAMBLE_CONTRIBUTION_BODY = "body", PREAMBLE_CONTRIBUTION_HEAD = "head", FORM_STATE_IS_MATCHING = "F!", FORM_STATE_IS_NOT_MATCHING = "F", DOCUMENT_READY_STATE_LOADING = "loading", STYLE = "style", HostContextNamespaceNone = 0, HostContextNamespaceSvg = 1, HostContextNamespaceMath = 2, eventsEnabled = null, selectionInformation = null;
function getOwnerDocumentFromRootContainer(rootContainerElement) {
  return rootContainerElement.nodeType === 9 ? rootContainerElement : rootContainerElement.ownerDocument;
}
function getRootHostContext(rootContainerInstance) {
  let type, context, nodeType = rootContainerInstance.nodeType;
  switch (nodeType) {
    case 9:
    case 11: {
      type = nodeType === 9 ? "#document" : "#fragment";
      let root2 = rootContainerInstance.documentElement;
      if (root2) {
        let namespaceURI = root2.namespaceURI;
        context = namespaceURI ? getOwnHostContext(namespaceURI) : HostContextNamespaceNone;
      } else
        context = HostContextNamespaceNone;
      break;
    }
    default: {
      let container = !!0 && nodeType === 8 ? rootContainerInstance.parentNode : rootContainerInstance;
      type = container.tagName;
      let namespaceURI = container.namespaceURI;
      if (namespaceURI) {
        let ownContext = getOwnHostContext(namespaceURI);
        context = getChildHostContextProd(ownContext, type);
      } else
        switch (type) {
          case "svg":
            context = HostContextNamespaceSvg;
            break;
          case "math":
            context = HostContextNamespaceMath;
            break;
          default:
            context = HostContextNamespaceNone;
            break;
        }
      break;
    }
  }
  return context;
}
function getOwnHostContext(namespaceURI) {
  switch (namespaceURI) {
    case SVG_NAMESPACE:
      return HostContextNamespaceSvg;
    case MATH_NAMESPACE:
      return HostContextNamespaceMath;
    default:
      return HostContextNamespaceNone;
  }
}
function getChildHostContextProd(parentNamespace, type) {
  if (parentNamespace === HostContextNamespaceNone)
    switch (type) {
      case "svg":
        return HostContextNamespaceSvg;
      case "math":
        return HostContextNamespaceMath;
      default:
        return HostContextNamespaceNone;
    }
  return parentNamespace === HostContextNamespaceSvg && type === "foreignObject" ? HostContextNamespaceNone : parentNamespace;
}
function getChildHostContext(parentHostContext, type) {
  return getChildHostContextProd(parentHostContext, type);
}
function prepareForCommit(containerInfo) {
  eventsEnabled = isEnabled(), selectionInformation = getSelectionInformation(containerInfo);
  let activeInstance = null;
  if (!1) {
    let focusedElem = selectionInformation.focusedElem;
    focusedElem !== null && (activeInstance = getClosestInstanceFromNode(focusedElem));
  }
  return setEnabled(!1), activeInstance;
}
function beforeActiveInstanceBlur(internalInstanceHandle) {
  !1;
}
function afterActiveInstanceBlur() {
  !1;
}
function resetAfterCommit(containerInfo) {
  restoreSelection(selectionInformation, containerInfo), setEnabled(eventsEnabled), eventsEnabled = null, selectionInformation = null;
}
function createHoistableInstance(type, props, rootContainerInstance, internalInstanceHandle) {
  let domElement = getOwnerDocumentFromRootContainer(
    rootContainerInstance
  ).createElement(type);
  return precacheFiberNode(internalInstanceHandle, domElement), updateFiberProps(domElement, props), setInitialProperties(domElement, type, props), markNodeAsHoistable(domElement), domElement;
}
function createInstance(type, props, rootContainerInstance, hostContext, internalInstanceHandle) {
  let hostContextProd;
  hostContextProd = hostContext;
  let ownerDocument = getOwnerDocumentFromRootContainer(
    rootContainerInstance
  ), domElement;
  switch (hostContextProd) {
    case HostContextNamespaceSvg:
      domElement = ownerDocument.createElementNS(SVG_NAMESPACE, type);
      break;
    case HostContextNamespaceMath:
      domElement = ownerDocument.createElementNS(MATH_NAMESPACE, type);
      break;
    default:
      switch (type) {
        case "svg": {
          domElement = ownerDocument.createElementNS(SVG_NAMESPACE, type);
          break;
        }
        case "math": {
          domElement = ownerDocument.createElementNS(MATH_NAMESPACE, type);
          break;
        }
        case "script": {
          let div = ownerDocument.createElement("div");
          div.innerHTML = "<script><\/script>";
          let firstChild = div.firstChild;
          domElement = div.removeChild(firstChild);
          break;
        }
        case "select": {
          typeof props.is == "string" ? domElement = ownerDocument.createElement("select", { is: props.is }) : domElement = ownerDocument.createElement("select"), props.multiple ? domElement.multiple = !0 : props.size && (domElement.size = props.size);
          break;
        }
        default:
          typeof props.is == "string" ? domElement = ownerDocument.createElement(type, { is: props.is }) : domElement = ownerDocument.createElement(type);
      }
  }
  return precacheFiberNode(internalInstanceHandle, domElement), updateFiberProps(domElement, props), domElement;
}
function cloneMutableInstance(instance, keepChildren) {
  return instance.cloneNode(keepChildren);
}
function appendInitialChild(parentInstance, child) {
  parentInstance.appendChild(child);
}
function finalizeInitialChildren(domElement, type, props, hostContext) {
  switch (setInitialProperties(domElement, type, props), type) {
    case "button":
    case "input":
    case "select":
    case "textarea":
      return !!props.autoFocus;
    case "img":
      return !0;
    default:
      return !1;
  }
}
function finalizeHydratedChildren(domElement, type, props, hostContext) {
  if (!!1)
    return !1;
  switch (type) {
    case "input":
    case "select":
    case "textarea":
    case "img":
      return !0;
    default:
      return !1;
  }
}
function shouldSetTextContent(type, props) {
  return type === "textarea" || type === "noscript" || typeof props.children == "string" || typeof props.children == "number" || typeof props.children == "bigint" || typeof props.dangerouslySetInnerHTML == "object" && props.dangerouslySetInnerHTML !== null && props.dangerouslySetInnerHTML.__html != null;
}
function createTextInstance(text, rootContainerInstance, hostContext, internalInstanceHandle) {
  let textNode = getOwnerDocumentFromRootContainer(
    rootContainerInstance
  ).createTextNode(text);
  return precacheFiberNode(internalInstanceHandle, textNode), textNode;
}
function cloneMutableTextInstance(textInstance) {
  return textInstance.cloneNode(!1);
}
var currentPopstateTransitionEvent = null;
function shouldAttemptEagerTransition() {
  let event = window.event;
  return event && event.type === "popstate" ? event === currentPopstateTransitionEvent ? !1 : (currentPopstateTransitionEvent = event, !0) : (currentPopstateTransitionEvent = null, !1);
}
var schedulerEvent;
function trackSchedulerEvent() {
  schedulerEvent = window.event;
}
function resolveEventType() {
  let event = window.event;
  return event && event !== schedulerEvent ? event.type : null;
}
function resolveEventTimeStamp() {
  let event = window.event;
  return event && event !== schedulerEvent ? event.timeStamp : -1.1;
}
var isPrimaryRenderer = !0;
var scheduleTimeout = typeof setTimeout == "function" ? setTimeout : void 0, cancelTimeout = typeof clearTimeout == "function" ? clearTimeout : void 0, noTimeout = -1, localPromise = typeof Promise == "function" ? Promise : void 0, localRequestAnimationFrame = typeof requestAnimationFrame == "function" ? requestAnimationFrame : scheduleTimeout;
function preparePortalMount(portalInstance) {
  listenToAllSupportedEvents(portalInstance);
}
function prepareScopeUpdate(scopeInstance, internalInstanceHandle) {
  !1;
}
function getInstanceFromScope(scopeInstance) {
  return null;
}
var supportsMicrotasks = !0, scheduleMicrotask = typeof queueMicrotask == "function" ? queueMicrotask : typeof localPromise < "u" ? (callback) => localPromise.resolve(null).then(callback).catch(handleErrorInNextTick) : scheduleTimeout;
function handleErrorInNextTick(error) {
  setTimeout(() => {
    throw error;
  });
}
var supportsMutation = !0;
function commitMount(domElement, type, newProps, internalInstanceHandle) {
  switch (type) {
    case "button":
    case "input":
    case "select":
    case "textarea":
      newProps.autoFocus && domElement.focus();
      return;
    case "img": {
      if (newProps.src) {
        let src = newProps.src;
        if (!1)
          try {
            setSrcObject(domElement, type, src);
            return;
          } catch {
          }
        domElement.src = src;
      } else newProps.srcSet && (domElement.srcset = newProps.srcSet);
      return;
    }
  }
}
function commitHydratedInstance(domElement, type, props, internalInstanceHandle) {
  if (!1)
    switch (type) {
      case "input": {
        hydrateInput(
          domElement,
          props.value,
          props.defaultValue,
          props.checked,
          props.defaultChecked
        );
        break;
      }
      case "select": {
        hydrateSelect(
          domElement,
          props.value,
          props.defaultValue,
          props.multiple
        );
        break;
      }
      case "textarea":
        hydrateTextarea(domElement, props.value, props.defaultValue);
        break;
      case "img":
        break;
    }
}
function commitUpdate(domElement, type, oldProps, newProps, internalInstanceHandle) {
  updateProperties(domElement, type, oldProps, newProps), updateFiberProps(domElement, newProps);
}
function resetTextContent(domElement) {
  setTextContent_default(domElement, "");
}
function commitTextUpdate(textInstance, oldText, newText) {
  textInstance.nodeValue = newText;
}
var supportsMoveBefore = (
  // $FlowFixMe[prop-missing]: We're doing the feature detection here.
  !1
);
function appendChild(parentInstance, child) {
  supportsMoveBefore && child.parentNode !== null ? parentInstance.moveBefore(child, null) : parentInstance.appendChild(child);
}
function appendChildToContainer(container, child) {
  let parentNode;
  if (container.nodeType === 9)
    parentNode = container.body;
  else if (!!0 && container.nodeType === 8) {
    parentNode = container.parentNode, supportsMoveBefore && child.parentNode !== null ? parentNode.moveBefore(child, container) : parentNode.insertBefore(child, container);
    return;
  } else container.nodeName === "HTML" ? parentNode = container.ownerDocument.body : parentNode = container;
  supportsMoveBefore && child.parentNode !== null ? parentNode.moveBefore(child, null) : parentNode.appendChild(child);
  let reactRootContainer = container._reactRootContainer;
  // $FlowFixMe[invalid-compare]
  reactRootContainer == null && parentNode.onclick === null && trapClickOnNonInteractiveElement(parentNode);
}
function insertBefore(parentInstance, child, beforeChild) {
  supportsMoveBefore && child.parentNode !== null ? parentInstance.moveBefore(child, beforeChild) : parentInstance.insertBefore(child, beforeChild);
}
function insertInContainerBefore(container, child, beforeChild) {
  let parentNode;
  container.nodeType === 9 ? parentNode = container.body : !!0 && container.nodeType === 8 ? parentNode = container.parentNode : container.nodeName === "HTML" ? parentNode = container.ownerDocument.body : parentNode = container, supportsMoveBefore && child.parentNode !== null ? parentNode.moveBefore(child, beforeChild) : parentNode.insertBefore(child, beforeChild);
}
function isSingletonScope(type) {
  return type === "head";
}
function createEvent(type, bubbles) {
  let event = document.createEvent("Event");
  return event.initEvent(type, bubbles, !1), event;
}
function dispatchBeforeDetachedBlur(target, internalInstanceHandle) {
  if (!1) {
    let event = createEvent("beforeblur", !0);
    event._detachedInterceptFiber = internalInstanceHandle, target.dispatchEvent(event);
  }
}
function dispatchAfterDetachedBlur(target) {
  if (!1) {
    let event = createEvent("afterblur", !1);
    event.relatedTarget = target, document.dispatchEvent(event);
  }
}
function removeChild(parentInstance, child) {
  parentInstance.removeChild(child);
}
function removeChildFromContainer(container, child) {
  let parentNode;
  container.nodeType === 9 ? parentNode = container.body : !!0 && container.nodeType === 8 ? parentNode = container.parentNode : container.nodeName === "HTML" ? parentNode = container.ownerDocument.body : parentNode = container, parentNode.removeChild(child);
}
function clearHydrationBoundary(parentInstance, hydrationInstance) {
  let node = hydrationInstance, depth = 0;
  do {
    let nextNode = node.nextSibling;
    if (parentInstance.removeChild(node), nextNode && nextNode.nodeType === 8) {
      let data = nextNode.data;
      if (data === SUSPENSE_END_DATA || data === ACTIVITY_END_DATA)
        if (depth === 0) {
          parentInstance.removeChild(nextNode), retryIfBlockedOn(hydrationInstance);
          return;
        } else
          depth--;
      else if (data === SUSPENSE_START_DATA || data === SUSPENSE_PENDING_START_DATA || data === SUSPENSE_QUEUED_START_DATA || data === SUSPENSE_FALLBACK_START_DATA || data === ACTIVITY_START_DATA)
        depth++;
      else if (data === PREAMBLE_CONTRIBUTION_HTML) {
        let documentElement = parentInstance.ownerDocument.documentElement;
        clearSingletonPreambleContribution(documentElement);
      } else if (data === PREAMBLE_CONTRIBUTION_HEAD) {
        let head = parentInstance.ownerDocument.head;
        clearSingletonPreambleContribution(head), clearHead(head);
      } else if (data === PREAMBLE_CONTRIBUTION_BODY) {
        let body = parentInstance.ownerDocument.body;
        clearSingletonPreambleContribution(body);
      }
    }
    node = nextNode;
  } while (node);
  retryIfBlockedOn(hydrationInstance);
}
function clearSuspenseBoundary(parentInstance, suspenseInstance) {
  clearHydrationBoundary(parentInstance, suspenseInstance);
}
function clearHydrationBoundaryFromContainer(container, hydrationInstance) {
  let parentNode;
  container.nodeType === 9 ? parentNode = container.body : !!0 && container.nodeType === 8 ? parentNode = container.parentNode : container.nodeName === "HTML" ? parentNode = container.ownerDocument.body : parentNode = container, clearHydrationBoundary(parentNode, hydrationInstance), retryIfBlockedOn(container);
}
function clearSuspenseBoundaryFromContainer(container, suspenseInstance) {
  clearHydrationBoundaryFromContainer(container, suspenseInstance);
}
function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
  let node = suspenseInstance, depth = 0;
  do {
    let nextNode = node.nextSibling;
    if (node.nodeType === 1) {
      let instance = node;
      isHidden ? (instance._stashedDisplay = instance.style.display, instance.style.display = "none") : (instance.style.display = instance._stashedDisplay || "", instance.getAttribute("style") === "" && instance.removeAttribute("style"));
    } else if (node.nodeType === 3) {
      let textNode = node;
      isHidden ? (textNode._stashedText = textNode.nodeValue, textNode.nodeValue = "") : textNode.nodeValue = textNode._stashedText || "";
    }
    if (nextNode && nextNode.nodeType === 8) {
      let data = nextNode.data;
      if (data === SUSPENSE_END_DATA) {
        if (depth === 0)
          return;
        depth--;
      } else (data === SUSPENSE_START_DATA || data === SUSPENSE_PENDING_START_DATA || data === SUSPENSE_QUEUED_START_DATA || data === SUSPENSE_FALLBACK_START_DATA) && depth++;
    }
    node = nextNode;
  } while (node);
}
function hideDehydratedBoundary(suspenseInstance) {
  hideOrUnhideDehydratedBoundary(suspenseInstance, !0);
}
function hideInstance(instance) {
  instance = instance;
  let style2 = instance.style;
  typeof style2.setProperty == "function" ? style2.setProperty("display", "none", "important") : style2.display = "none";
}
function hideTextInstance(textInstance) {
  textInstance.nodeValue = "";
}
function unhideDehydratedBoundary(dehydratedInstance) {
  hideOrUnhideDehydratedBoundary(dehydratedInstance, !1);
}
function unhideInstance(instance, props) {
  instance = instance;
  let styleProp = props[STYLE], display = /* $FlowFixMe[invalid-compare] */ styleProp != null && styleProp.hasOwnProperty("display") ? styleProp.display : null;
  instance.style.display = display == null || typeof display == "boolean" ? "" : (
    // The value would've errored already if it wasn't safe.
    // eslint-disable-next-line react-internal/safe-string-coercion
    ("" + display).trim()
  );
}
function unhideTextInstance(textInstance, text) {
  textInstance.nodeValue = text;
}
function countClientRects(rects) {
  if (rects.length === 1)
    return 1;
  let count = 0;
  for (let i = 0; i < rects.length; i++) {
    let rect = rects[i];
    rect.width > 0 && rect.height > 0 && count++;
  }
  return count;
}
function applyViewTransitionName(instance, name, className) {
  instance = instance;
  let escapedName = CSS.escape(name) !== name ? "r-" + btoa(name).replace(/=/g, "") : name;
  instance.style.viewTransitionName = escapedName, className != null && (instance.style.viewTransitionClass = className);
  let computedStyle = getComputedStyle(instance);
  if (computedStyle.display === "inline") {
    let rects = instance.getClientRects();
    if (
      // $FlowFixMe[incompatible-type]
      countClientRects(rects) === 1
    ) {
      let style2 = instance.style;
      style2.display = rects.length === 1 ? "inline-block" : "block", style2.marginTop = "-" + computedStyle.paddingTop, style2.marginBottom = "-" + computedStyle.paddingBottom;
    }
  }
}
function restoreViewTransitionName(instance, props) {
  instance = instance;
  let style2 = instance.style, styleProp = props[STYLE], viewTransitionName = styleProp != null ? styleProp.hasOwnProperty("viewTransitionName") ? styleProp.viewTransitionName : styleProp.hasOwnProperty("view-transition-name") ? styleProp["view-transition-name"] : null : null;
  style2.viewTransitionName = viewTransitionName == null || typeof viewTransitionName == "boolean" ? "" : (
    // The value would've errored already if it wasn't safe.
    // eslint-disable-next-line react-internal/safe-string-coercion
    ("" + viewTransitionName).trim()
  );
  let viewTransitionClass = styleProp != null ? styleProp.hasOwnProperty("viewTransitionClass") ? styleProp.viewTransitionClass : styleProp.hasOwnProperty("view-transition-class") ? styleProp["view-transition-class"] : null : null;
  if (style2.viewTransitionClass = viewTransitionClass == null || typeof viewTransitionClass == "boolean" ? "" : (
    // The value would've errored already if it wasn't safe.
    // eslint-disable-next-line react-internal/safe-string-coercion
    ("" + viewTransitionClass).trim()
  ), style2.display === "inline-block")
    if (styleProp == null)
      style2.display = style2.margin = "";
    else {
      let display = styleProp.display;
      style2.display = display == null || typeof display == "boolean" ? "" : display;
      let margin = styleProp.margin;
      if (margin != null)
        style2.margin = margin;
      else {
        let marginTop = styleProp.hasOwnProperty("marginTop") ? styleProp.marginTop : styleProp["margin-top"];
        style2.marginTop = marginTop == null || typeof marginTop == "boolean" ? "" : marginTop;
        let marginBottom = styleProp.hasOwnProperty("marginBottom") ? styleProp.marginBottom : styleProp["margin-bottom"];
        style2.marginBottom = marginBottom == null || typeof marginBottom == "boolean" ? "" : marginBottom;
      }
    }
}
function cancelViewTransitionName(instance, oldName, props) {
  restoreViewTransitionName(instance, props);
  let documentElement = instance.ownerDocument.documentElement;
  documentElement !== null && documentElement.animate(
    { opacity: [0, 0], pointerEvents: ["none", "none"] },
    // $FlowFixMe[incompatible-type]
    {
      duration: 0,
      fill: "forwards",
      pseudoElement: "::view-transition-group(" + oldName + ")"
    }
  );
}
function cancelRootViewTransitionName(rootContainer) {
  let documentElement = rootContainer.nodeType === 9 ? rootContainer.documentElement : rootContainer.ownerDocument.documentElement;
  !!0 && rootContainer.nodeType === 8 || documentElement !== null && // $FlowFixMe[prop-missing]
  documentElement.style.viewTransitionName === "" && (documentElement.style.viewTransitionName = "none", documentElement.animate(
    { opacity: [0, 0], pointerEvents: ["none", "none"] },
    // $FlowFixMe[incompatible-type]
    {
      duration: 0,
      fill: "forwards",
      pseudoElement: "::view-transition-group(root)"
    }
  ), documentElement.animate(
    { width: [0, 0], height: [0, 0] },
    // $FlowFixMe[incompatible-call]
    // $FlowFixMe[incompatible-type]
    {
      duration: 0,
      fill: "forwards",
      pseudoElement: "::view-transition"
    }
  ));
}
function restoreRootViewTransitionName(rootContainer) {
  let containerInstance;
  if (rootContainer.nodeType === 9 ? containerInstance = rootContainer.body : rootContainer.nodeName === "HTML" ? containerInstance = rootContainer.ownerDocument.body : containerInstance = rootContainer, !!0 && containerInstance.nodeType === 8)
    return;
  // $FlowFixMe[prop-missing]
  containerInstance.style.viewTransitionName === "root" && (containerInstance.style.viewTransitionName = "");
  let documentElement = containerInstance.ownerDocument.documentElement;
  documentElement !== null && // $FlowFixMe[prop-missing]
  documentElement.style.viewTransitionName === "none" && (documentElement.style.viewTransitionName = "");
}
function getComputedTransform(style2) {
  let computedStyle = style2, transform = computedStyle.transform;
  transform === "none" && (transform = "");
  let scale = computedStyle.scale;
  if (scale !== "none" && scale !== "") {
    let parts = scale.split(" ");
    transform = (parts.length === 3 ? "scale3d" : "scale") + "(" + parts.join(", ") + ") " + transform;
  }
  let rotate = computedStyle.rotate;
  if (rotate !== "none" && rotate !== "") {
    let parts = rotate.split(" ");
    parts.length === 1 ? transform = "rotate(" + parts[0] + ") " + transform : parts.length === 2 ? transform = "rotate" + parts[0].toUpperCase() + "(" + parts[1] + ") " + transform : transform = "rotate3d(" + parts.join(", ") + ") " + transform;
  }
  let translate = computedStyle.translate;
  if (translate !== "none" && translate !== "") {
    let parts = translate.split(" ");
    transform = (parts.length === 3 ? "translate3d" : "translate") + "(" + parts.join(", ") + ") " + transform;
  }
  return transform;
}
function moveOutOfViewport(originalStyle, element) {
  let transform = getComputedTransform(originalStyle);
  element.style.translate = "none", element.style.scale = "none", element.style.rotate = "none", element.style.transform = "translate(-20000px, -20000px) " + transform;
}
function moveOldFrameIntoViewport(keyframe) {
  let computedTransform = keyframe.transform;
  if (computedTransform != null) {
    let transform = computedTransform === "none" ? "" : computedTransform;
    transform = "translate(20000px, 20000px) " + transform, keyframe.transform = transform;
  }
}
function cloneRootViewTransitionContainer(rootContainer) {
  let documentElement = rootContainer.nodeType === 9 ? rootContainer.documentElement : rootContainer.ownerDocument.documentElement;
  documentElement !== null && // $FlowFixMe[prop-missing]
  documentElement.style.viewTransitionName === "" && (documentElement.style.viewTransitionName = "none");
  let containerInstance;
  if (rootContainer.nodeType === 9)
    containerInstance = rootContainer.body;
  else if (rootContainer.nodeName === "HTML")
    containerInstance = rootContainer.ownerDocument.body;
  else {
    if (!!0 && rootContainer.nodeType === 8)
      throw new Error(
        "Cannot use a startGestureTransition() with a comment node root."
      );
    containerInstance = rootContainer;
  }
  let containerParent = containerInstance.parentNode;
  if (containerParent === null)
    throw new Error(
      "Cannot use a startGestureTransition() on a detached root."
    );
  let clone = containerInstance.cloneNode(!1), computedStyle = getComputedStyle(containerInstance);
  if (!(computedStyle.position === "absolute" || computedStyle.position === "fixed")) {
    let positionedAncestor = containerParent;
    for (; positionedAncestor.parentNode != null && positionedAncestor.parentNode.nodeType !== 9 && getComputedStyle(positionedAncestor).position === "static"; )
      positionedAncestor = positionedAncestor.parentNode;
    let positionedAncestorStyle = positionedAncestor.style, containerInstanceStyle = containerInstance.style, prevAncestorTranslate = positionedAncestorStyle.translate, prevAncestorScale = positionedAncestorStyle.scale, prevAncestorRotate = positionedAncestorStyle.rotate, prevAncestorTransform = positionedAncestorStyle.transform, prevTranslate = containerInstanceStyle.translate, prevScale = containerInstanceStyle.scale, prevRotate = containerInstanceStyle.rotate, prevTransform = containerInstanceStyle.transform;
    positionedAncestorStyle.translate = "none", positionedAncestorStyle.scale = "none", positionedAncestorStyle.rotate = "none", positionedAncestorStyle.transform = "none", containerInstanceStyle.translate = "none", containerInstanceStyle.scale = "none", containerInstanceStyle.rotate = "none", containerInstanceStyle.transform = "none";
    let ancestorRect = positionedAncestor.getBoundingClientRect(), rect = containerInstance.getBoundingClientRect(), cloneStyle = clone.style;
    cloneStyle.position = "absolute", cloneStyle.top = rect.top - ancestorRect.top + "px", cloneStyle.left = rect.left - ancestorRect.left + "px", cloneStyle.width = rect.width + "px", cloneStyle.height = rect.height + "px", cloneStyle.margin = "0px", cloneStyle.boxSizing = "border-box", positionedAncestorStyle.translate = prevAncestorTranslate, positionedAncestorStyle.scale = prevAncestorScale, positionedAncestorStyle.rotate = prevAncestorRotate, positionedAncestorStyle.transform = prevAncestorTransform, containerInstanceStyle.translate = prevTranslate, containerInstanceStyle.scale = prevScale, containerInstanceStyle.rotate = prevRotate, containerInstanceStyle.transform = prevTransform;
  }
  return clone.style.viewTransitionName = "root", moveOutOfViewport(computedStyle, clone), containerInstance.parentNode.insertBefore(
    clone,
    containerInstance.nextSibling
  ), clone;
}
function removeRootViewTransitionClone(rootContainer, clone) {
  let containerInstance;
  rootContainer.nodeType === 9 ? containerInstance = rootContainer.body : rootContainer.nodeName === "HTML" ? containerInstance = rootContainer.ownerDocument.body : containerInstance = rootContainer;
  let containerParent = containerInstance.parentNode;
  if (containerParent === null)
    throw new Error(
      "Cannot use a startGestureTransition() on a detached root."
    );
  containerParent.removeChild(clone), containerInstance.style.viewTransitionName = "root";
}
function createMeasurement(rect, computedStyle, element) {
  let ownerWindow = element.ownerDocument.defaultView;
  return {
    rect,
    abs: (
      // Absolutely positioned instances don't contribute their size to the parent.
      computedStyle.position === "absolute" || computedStyle.position === "fixed"
    ),
    clip: (
      // If a ViewTransition boundary acts as a clipping parent group we should
      // always mark it to animate if its children do so that we can clip them.
      // This doesn't actually have any effect yet until browsers implement
      // layered capture and nested view transitions.
      computedStyle.clipPath !== "none" || computedStyle.overflow !== "visible" || computedStyle.filter !== "none" || computedStyle.mask !== "none" || computedStyle.mask !== "none" || computedStyle.borderRadius !== "0px"
    ),
    view: (
      // If the instance was within the bounds of the viewport. We don't care as
      // much about if it was fully occluded because then it can still pop out.
      rect.bottom >= 0 && rect.right >= 0 && rect.top <= ownerWindow.innerHeight && rect.left <= ownerWindow.innerWidth
    )
  };
}
function measureInstance(instance) {
  let rect = instance.getBoundingClientRect(), computedStyle = getComputedStyle(instance);
  return createMeasurement(rect, computedStyle, instance);
}
function measureClonedInstance(instance) {
  let measuredRect = instance.getBoundingClientRect(), rect = new DOMRect(
    measuredRect.x + 2e4,
    measuredRect.y + 2e4,
    measuredRect.width,
    measuredRect.height
  ), computedStyle = getComputedStyle(instance);
  return createMeasurement(rect, computedStyle, instance);
}
function wasInstanceInViewport(measurement) {
  return measurement.view;
}
function hasInstanceChanged(oldMeasurement, newMeasurement) {
  if (newMeasurement.clip)
    return !0;
  let oldRect = oldMeasurement.rect, newRect = newMeasurement.rect;
  return oldRect.y !== newRect.y || oldRect.x !== newRect.x || oldRect.height !== newRect.height || oldRect.width !== newRect.width;
}
function hasInstanceAffectedParent(oldMeasurement, newMeasurement) {
  if (newMeasurement.abs)
    return !oldMeasurement.abs;
  let oldRect = oldMeasurement.rect, newRect = newMeasurement.rect;
  return oldRect.height !== newRect.height || oldRect.width !== newRect.width;
}
var SUSPENSEY_FONT_AND_IMAGE_TIMEOUT = 500;
function customizeViewTransitionError(error, ignoreAbort) {
  if (typeof error == "object" && error !== null)
    switch (error.name) {
      case "TimeoutError":
        break;
      case "AbortError": {
        if (ignoreAbort)
          return null;
        break;
      }
      case "InvalidStateError": {
        if (error.message === "View transition was skipped because document visibility state is hidden." || error.message === "Skipping view transition because document visibility state has become hidden." || error.message === "Skipping view transition because viewport size changed." || // Chrome uses a generic error message instead of specific reasons. It will log a
        // more specific reason in the console but the user might not look there.
        // Some of these errors are important to surface like duplicate name errors but
        // it's too noisy for unactionable cases like the document was hidden. Therefore,
        // we hide all of them and hopefully it surfaces in another browser.
        error.message === "Transition was aborted because of invalid state")
          return null;
        break;
      }
    }
  return error;
}
function forceLayout(ownerDocument) {
  return ownerDocument.documentElement.clientHeight;
}
function waitForImageToLoad(resolve) {
  this.addEventListener("load", resolve), this.addEventListener("error", resolve);
}
function startViewTransition(suspendedState, rootContainer, transitionTypes, mutationCallback, layoutCallback, afterMutationCallback, spawnedWorkCallback, passiveCallback, errorCallback, blockedCallback, finishedAnimation) {
  let ownerDocument = rootContainer.nodeType === 9 ? rootContainer : rootContainer.ownerDocument;
  try {
    let transition = ownerDocument.startViewTransition({
      update() {
        let ownerWindow = ownerDocument.defaultView, pendingNavigation = ownerWindow.navigation && ownerWindow.navigation.transition, previousFontLoadingStatus = ownerDocument.fonts.status;
        mutationCallback();
        let blockingPromises = [];
        previousFontLoadingStatus === "loaded" && (forceLayout(ownerDocument), // $FlowFixMe[prop-missing]
        ownerDocument.fonts.status === "loading" && blockingPromises.push(ownerDocument.fonts.ready));
        let blockingIndexSnapshot = blockingPromises.length;
        if (suspendedState !== null) {
          let suspenseyImages = suspendedState.suspenseyImages, imgBytes = 0;
          for (let i = 0; i < suspenseyImages.length; i++) {
            let suspenseyImage = suspenseyImages[i];
            if (!suspenseyImage.complete) {
              let rect = suspenseyImage.getBoundingClientRect();
              if (rect.bottom > 0 && rect.right > 0 && rect.top < ownerWindow.innerHeight && rect.left < ownerWindow.innerWidth) {
                if (imgBytes += estimateImageBytes(suspenseyImage), imgBytes > estimatedBytesWithinLimit) {
                  blockingPromises.length = blockingIndexSnapshot;
                  break;
                }
                let loadingImage = new Promise(
                  waitForImageToLoad.bind(suspenseyImage)
                );
                blockingPromises.push(loadingImage);
              }
            }
          }
        }
        if (blockingPromises.length > 0) {
          if (!1) {
            let blockedReason = blockingIndexSnapshot > 0 ? blockingPromises.length > blockingIndexSnapshot ? "Waiting on Fonts and Images" : "Waiting on Fonts" : "Waiting on Images";
            blockedCallback(blockedReason);
          }
          let blockingReady = Promise.race([
            Promise.all(blockingPromises),
            new Promise(
              (resolve) => setTimeout(resolve, SUSPENSEY_FONT_AND_IMAGE_TIMEOUT)
            )
          ]).then(layoutCallback, layoutCallback);
          return (pendingNavigation ? Promise.allSettled([pendingNavigation.finished, blockingReady]) : blockingReady).then(afterMutationCallback, afterMutationCallback);
        }
        if (layoutCallback(), pendingNavigation)
          return pendingNavigation.finished.then(
            afterMutationCallback,
            afterMutationCallback
          );
        afterMutationCallback();
      },
      types: transitionTypes
    });
    ownerDocument.__reactViewTransition = transition;
    let viewTransitionAnimations = [], readyCallback = () => {
      let animations = ownerDocument.documentElement.getAnimations({ subtree: !0 });
      for (let i = 0; i < animations.length; i++) {
        let animation = animations[i], effect = animation.effect, pseudoElement = effect.pseudoElement;
        if (pseudoElement != null && pseudoElement.startsWith("::view-transition")) {
          viewTransitionAnimations.push(animation);
          let keyframes = effect.getKeyframes(), width, height, unchangedDimensions = !0;
          for (let j = 0; j < keyframes.length; j++) {
            let keyframe = keyframes[j], w = keyframe.width;
            if (width === void 0)
              width = w;
            else if (width !== w) {
              unchangedDimensions = !1;
              break;
            }
            let h = keyframe.height;
            if (height === void 0)
              height = h;
            else if (height !== h) {
              unchangedDimensions = !1;
              break;
            }
            delete keyframe.width, delete keyframe.height, keyframe.transform === "none" && delete keyframe.transform;
          }
          if (unchangedDimensions && width !== void 0 && height !== void 0) {
            effect.setKeyframes(keyframes);
            let computedStyle = getComputedStyle(
              // $FlowFixMe[incompatible-type]
              effect.target,
              // $FlowFixMe[prop-missing]
              effect.pseudoElement
            );
            if (computedStyle.width !== width || computedStyle.height !== height) {
              let first = keyframes[0];
              first.width = width, first.height = height;
              let last = keyframes[keyframes.length - 1];
              last.width = width, last.height = height, effect.setKeyframes(keyframes);
            }
          }
        }
      }
      spawnedWorkCallback();
    }, handleError = (error) => {
      ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
      try {
        error = customizeViewTransitionError(error, !1), error !== null && errorCallback(error);
      } finally {
        mutationCallback(), layoutCallback(), spawnedWorkCallback(), !1;
      }
    };
    return transition.ready.then(readyCallback, handleError), transition.finished.finally(() => {
      for (let i = 0; i < viewTransitionAnimations.length; i++)
        viewTransitionAnimations[i].cancel();
      ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null), !1, passiveCallback();
    }), transition;
  } catch {
    return mutationCallback(), layoutCallback(), !1, spawnedWorkCallback(), null;
  }
}
function mergeTranslate(translateA, translateB) {
  if (!translateA || translateA === "none")
    return translateB || "";
  if (!translateB || translateB === "none")
    return translateA || "";
  let partsA = translateA.split(" "), partsB = translateB.split(" "), i, result = "";
  for (i = 0; i < partsA.length && i < partsB.length; i++)
    i > 0 && (result += " "), result += "calc(" + partsA[i] + " + " + partsB[i] + ")";
  for (; i < partsA.length; i++)
    result += " " + partsA[i];
  for (; i < partsB.length; i++)
    result += " " + partsB[i];
  return result;
}
function animateGesture(keyframes, targetElement, pseudoElement, timeline, viewTransitionAnimations, customTimelineCleanup, rangeStart, rangeEnd, moveFirstFrameIntoViewport, moveAllFramesIntoViewport) {
  let width, height, unchangedDimensions = !0;
  for (let i = 0; i < keyframes.length; i++) {
    let keyframe = keyframes[i];
    delete keyframe.easing, delete keyframe.computedOffset;
    let w = keyframe.width;
    width === void 0 ? width = w : width !== w && (unchangedDimensions = !1);
    let h = keyframe.height;
    if (height === void 0 ? height = h : height !== h && (unchangedDimensions = !1), keyframe.width === "auto" && delete keyframe.width, keyframe.height === "auto" && delete keyframe.height, keyframe.transform === "none" && delete keyframe.transform, moveAllFramesIntoViewport && keyframe.transform == null)
      if (keyframe.translate == null || keyframe.translate === "") {
        let elementTranslate = getComputedStyle(targetElement, pseudoElement).translate;
        keyframe.translate = mergeTranslate(
          elementTranslate,
          "20000px 20000px"
        );
      } else
        keyframe.translate = mergeTranslate(
          keyframe.translate,
          "20000px 20000px"
        );
  }
  if (moveFirstFrameIntoViewport && moveOldFrameIntoViewport(keyframes[0]), unchangedDimensions && width !== void 0 && height !== void 0) {
    let computedStyle = getComputedStyle(targetElement, pseudoElement);
    if (computedStyle.width === width && computedStyle.height === height)
      for (let i = 0; i < keyframes.length; i++) {
        let keyframe = keyframes[i];
        delete keyframe.width, delete keyframe.height;
      }
  }
  let reverse = rangeStart > rangeEnd;
  if (timeline instanceof AnimationTimeline) {
    let animation = targetElement.animate(keyframes, {
      pseudoElement,
      // Set the timeline to the current gesture timeline to drive the updates.
      timeline,
      // We reset all easing functions to linear so that it feels like you
      // have direct impact on the transition and to avoid double bouncing
      // from scroll bouncing.
      easing: "linear",
      // We fill in both direction for overscroll.
      fill: "both",
      // TODO: Should we preserve the fill instead?
      // We play all gestures in reverse, except if we're in reverse direction
      // in which case we need to play it in reverse of the reverse.
      direction: reverse ? "normal" : "reverse",
      // Range start needs to be higher than range end. If it goes in reverse
      // we reverse the whole animation below.
      rangeStart: (reverse ? rangeEnd : rangeStart) + "%",
      rangeEnd: (reverse ? rangeStart : rangeEnd) + "%"
    });
    viewTransitionAnimations.push(animation);
  } else {
    let animation = targetElement.animate(keyframes, {
      pseudoElement,
      // We reset all easing functions to linear so that it feels like you
      // have direct impact on the transition and to avoid double bouncing
      // from scroll bouncing.
      easing: "linear",
      // We fill in both direction for overscroll.
      fill: "both",
      // TODO: Should we preserve the fill instead?
      // We play all gestures in reverse, except if we're in reverse direction
      // in which case we need to play it in reverse of the reverse.
      direction: reverse ? "normal" : "reverse",
      // We set the delay and duration to represent the span of the range.
      delay: reverse ? rangeEnd : rangeStart,
      duration: reverse ? rangeStart - rangeEnd : rangeEnd - rangeStart
    });
    viewTransitionAnimations.push(animation);
    let cleanup = timeline.animate(animation);
    cleanup && customTimelineCleanup.push(cleanup);
  }
}
function startGestureTransition(suspendedState, rootContainer, timeline, rangeStart, rangeEnd, transitionTypes, mutationCallback, animateCallback, errorCallback, finishedAnimation) {
  let ownerDocument = rootContainer.nodeType === 9 ? rootContainer : rootContainer.ownerDocument;
  try {
    forceLayout(ownerDocument);
    let transition = ownerDocument.startViewTransition({
      update: mutationCallback,
      types: transitionTypes
    });
    ownerDocument.__reactViewTransition = transition;
    let customTimelineCleanup = [], viewTransitionAnimations = [], readyCallback = () => {
      let documentElement = ownerDocument.documentElement, animations = documentElement.getAnimations({ subtree: !0 }), foundGroups = /* @__PURE__ */ new Set(), foundNews = /* @__PURE__ */ new Set(), longestDuration = 0;
      for (let i = 0; i < animations.length; i++) {
        let effect = animations[i].effect, pseudoElement = effect.pseudoElement;
        if (pseudoElement != null) {
          if (pseudoElement.startsWith("::view-transition") && effect.target === documentElement) {
            let timing = effect.getTiming(), duration = (
              // $FlowFixMe[prop-missing]
              typeof timing.duration == "number" ? timing.duration : 0
            ), durationWithDelay = timing.delay + duration;
            durationWithDelay > longestDuration && (longestDuration = durationWithDelay), pseudoElement.startsWith("::view-transition-group") ? foundGroups.add(pseudoElement.slice(23)) : pseudoElement.startsWith("::view-transition-new") && foundNews.add(pseudoElement.slice(21));
          }
        }
      }
      let durationToRangeMultipler = (rangeEnd - rangeStart) / longestDuration;
      for (let i = 0; i < animations.length; i++) {
        let anim = animations[i];
        if (anim.playState !== "running")
          continue;
        let effect = anim.effect, pseudoElement = effect.pseudoElement;
        if (pseudoElement != null && pseudoElement.startsWith("::view-transition") && effect.target === documentElement) {
          anim.cancel();
          let isGeneratedGroupAnim = !1, isExitGroupAnim = !1;
          if (pseudoElement.startsWith("::view-transition-group")) {
            let groupName = pseudoElement.slice(23);
            if (foundNews.has(groupName)) {
              let animationName = anim.animationName;
              isGeneratedGroupAnim = animationName != null && // $FlowFixMe[prop-missing]
              animationName.startsWith("-ua-view-transition-group-anim-");
            } else
              isExitGroupAnim = !0;
          }
          let timing = effect.getTiming(), duration = (
            // $FlowFixMe[prop-missing]
            typeof timing.duration == "number" ? timing.duration : 0
          ), adjustedRangeStart = (
            // $FlowFixMe[unsafe-addition]
            // $FlowFixMe[prop-missing]
            rangeEnd - (duration + timing.delay) * durationToRangeMultipler
          ), adjustedRangeEnd = rangeEnd - // $FlowFixMe[prop-missing]
          // $FlowFixMe[unsafe-arithmetic]
          timing.delay * durationToRangeMultipler;
          if (timing.direction === "reverse" || timing.direction === "alternate-reverse") {
            let temp = adjustedRangeStart;
            adjustedRangeStart = adjustedRangeEnd, adjustedRangeEnd = temp;
          }
          if (animateGesture(
            effect.getKeyframes(),
            // $FlowFixMe[incompatible-type]: Always documentElement atm.
            effect.target,
            pseudoElement,
            timeline,
            viewTransitionAnimations,
            customTimelineCleanup,
            adjustedRangeStart,
            adjustedRangeEnd,
            isGeneratedGroupAnim,
            isExitGroupAnim
          ), pseudoElement.startsWith("::view-transition-old")) {
            let groupName = pseudoElement.slice(21);
            if (!foundGroups.has(groupName) && !foundNews.has(groupName)) {
              foundGroups.add(groupName);
              let pseudoElementName = "::view-transition-group" + groupName;
              animateGesture(
                [{}, {}],
                // $FlowFixMe[incompatible-type]: Always documentElement atm.
                effect.target,
                pseudoElementName,
                timeline,
                viewTransitionAnimations,
                customTimelineCleanup,
                rangeStart,
                rangeEnd,
                !1,
                !0
                // We let the helper apply the translate
              );
            }
          }
        }
      }
      let blockingAnim = documentElement.animate([{}, {}], {
        pseudoElement: "::view-transition",
        duration: 1
      });
      blockingAnim.pause(), viewTransitionAnimations.push(blockingAnim), animateCallback();
    }, readyForAnimations = navigator.userAgent.indexOf("Chrome") !== -1 ? () => requestAnimationFrame(readyCallback) : readyCallback, handleError = (error) => {
      ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null);
      try {
        error = customizeViewTransitionError(error, !0), error !== null && errorCallback(error);
      } finally {
        mutationCallback(), animateCallback(), !1;
      }
    };
    return transition.ready.then(readyForAnimations, handleError), transition.finished.finally(() => {
      for (let i = 0; i < viewTransitionAnimations.length; i++)
        viewTransitionAnimations[i].cancel();
      for (let i = 0; i < customTimelineCleanup.length; i++) {
        let cleanup = customTimelineCleanup[i];
        cleanup();
      }
      ownerDocument.__reactViewTransition === transition && (ownerDocument.__reactViewTransition = null), !1;
    }), transition;
  } catch {
    return mutationCallback(), animateCallback(), !1, null;
  }
}
function stopViewTransition(transition) {
  transition.skipTransition();
}
function addViewTransitionFinishedListener(transition, callback) {
  transition.finished.finally(callback);
}
function ViewTransitionPseudoElement(pseudo, name) {
  this._scope = document.documentElement, this._selector = "::view-transition-" + pseudo + "(" + name + ")";
}
ViewTransitionPseudoElement.prototype.animate = function(keyframes, options) {
  let opts = typeof options == "number" ? {
    duration: options
  } : Object.assign(
    // $FlowFixMe[prop-missing]
    // $FlowFixMe[incompatible-type]
    {},
    options
  );
  return opts.pseudoElement = this._selector, this._scope.animate(keyframes, opts);
};
ViewTransitionPseudoElement.prototype.getAnimations = function(options) {
  let scope = this._scope, selector = this._selector, animations = scope.getAnimations(
    // $FlowFixMe[prop-missing]
    // $FlowFixMe[incompatible-type]
    { subtree: !0 }
  ), result = [];
  for (let i = 0; i < animations.length; i++) {
    let effect = animations[i].effect;
    effect !== null && effect.target === scope && effect.pseudoElement === selector && result.push(animations[i]);
  }
  return result;
};
ViewTransitionPseudoElement.prototype.getComputedStyle = function() {
  let scope = this._scope, selector = this._selector;
  return getComputedStyle(scope, selector);
};
function createViewTransitionInstance(name) {
  return {
    name,
    group: new ViewTransitionPseudoElement("group", name),
    imagePair: new ViewTransitionPseudoElement("image-pair", name),
    old: new ViewTransitionPseudoElement("old", name),
    new: new ViewTransitionPseudoElement("new", name)
  };
}
function getCurrentGestureOffset(timeline) {
  let time = timeline.currentTime;
  if (time === null)
    throw new Error(
      "Cannot start a gesture with a disconnected AnimationTimeline."
    );
  return typeof time == "number" ? time : time.value;
}
function FragmentInstance(fragmentFiber) {
  this._fragmentFiber = fragmentFiber, this._eventListeners = null, this._observers = null;
}
FragmentInstance.prototype.addEventListener = function(type, listener, optionsOrUseCapture) {
  let signal = null, cleanup = null;
  if (optionsOrUseCapture != null && typeof optionsOrUseCapture != "boolean" && (signal = optionsOrUseCapture.signal || null, signal !== null && signal.aborted))
    return;
  this._eventListeners === null && (this._eventListeners = []);
  let listeners = this._eventListeners;
  if (indexOfEventListener(listeners, type, listener, optionsOrUseCapture) === -1) {
    let fragmentInstance = this, attachedListener = listener;
    if (isOnceOption(optionsOrUseCapture) && (attachedListener = function(event) {
      fragmentInstance.removeEventListener(
        type,
        listener,
        optionsOrUseCapture
      ), typeof listener == "function" ? listener.call(this, event) : listener.handleEvent(event);
    }), signal !== null) {
      let onAbort = fragmentInstance.removeEventListener.bind(
        fragmentInstance,
        type,
        listener,
        optionsOrUseCapture
      );
      signal.addEventListener("abort", onAbort, { once: !0 }), cleanup = signal.removeEventListener.bind(signal, "abort", onAbort);
    }
    let attachOptions = getAttachOptions(optionsOrUseCapture);
    listeners.push({
      type,
      listener,
      optionsOrUseCapture,
      attachedListener,
      cleanup
    }), traverseFragmentInstancesAndTextInstances(
      this._fragmentFiber,
      addEventListenerToChild,
      type,
      attachedListener,
      attachOptions
    );
  }
  this._eventListeners = listeners;
};
function addEventListenerToChild(child, type, listener, optionsOrUseCapture) {
  return getInstanceFromHostFiber(child).addEventListener(type, listener, optionsOrUseCapture), !1;
}
FragmentInstance.prototype.removeEventListener = function(type, listener, optionsOrUseCapture) {
  let listeners = this._eventListeners;
  if (listeners === null)
    return;
  let index2 = indexOfEventListener(
    listeners,
    type,
    listener,
    optionsOrUseCapture
  );
  if (index2 === -1)
    return;
  let {
    attachedListener,
    optionsOrUseCapture: storedOptions,
    cleanup
  } = listeners[index2], attachOptions = getAttachOptions(storedOptions);
  traverseFragmentInstancesAndTextInstances(
    this._fragmentFiber,
    removeEventListenerFromChild,
    type,
    attachedListener,
    attachOptions
  ), listeners.splice(index2, 1), cleanup !== null && cleanup();
};
function removeEventListenerFromChild(child, type, listener, optionsOrUseCapture) {
  return getInstanceFromHostFiber(child).removeEventListener(type, listener, optionsOrUseCapture), !1;
}
function isOnceOption(opts) {
  return opts != null && typeof opts != "boolean" && opts.once === !0;
}
function getAttachOptions(opts) {
  return opts == null || typeof opts == "boolean" || opts.once !== !0 && !(opts.signal instanceof AbortSignal) ? opts : {
    capture: opts.capture,
    passive: opts.passive
  };
}
function normalizeListenerOptions(opts) {
  return opts == null ? "c=0" : typeof opts == "boolean" ? `c=${opts ? "1" : "0"}` : `c=${opts.capture ? "1" : "0"}`;
}
function indexOfEventListener(eventListeners, type, listener, optionsOrUseCapture) {
  if (eventListeners.length === 0)
    return -1;
  let normalizedOptions = normalizeListenerOptions(optionsOrUseCapture);
  for (let i = 0; i < eventListeners.length; i++) {
    let item = eventListeners[i];
    if (item.type === type && item.listener === listener && normalizeListenerOptions(item.optionsOrUseCapture) === normalizedOptions)
      return i;
  }
  return -1;
}
FragmentInstance.prototype.dispatchEvent = function(event) {
  let parentHostFiber = getFragmentParentInstanceOrContainerFiber(
    this._fragmentFiber
  );
  if (parentHostFiber === null)
    return !0;
  let parentHostInstance = getInstanceFromHostFiber(
    parentHostFiber
  ), eventListeners = this._eventListeners;
  if (eventListeners !== null && eventListeners.length > 0 || !event.bubbles) {
    let temp = parentHostInstance.nodeType === 9 ? parentHostInstance.createComment("") : document.createTextNode("");
    if (eventListeners)
      for (let i = 0; i < eventListeners.length; i++) {
        let { type, attachedListener, optionsOrUseCapture } = eventListeners[i];
        temp.addEventListener(
          type,
          attachedListener,
          getAttachOptions(optionsOrUseCapture)
        );
      }
    parentHostInstance.appendChild(temp);
    let cancelable = temp.dispatchEvent(event);
    if (eventListeners)
      for (let i = 0; i < eventListeners.length; i++) {
        let { type, attachedListener, optionsOrUseCapture } = eventListeners[i];
        temp.removeEventListener(
          type,
          attachedListener,
          getAttachOptions(optionsOrUseCapture)
        );
      }
    return parentHostInstance.removeChild(temp), cancelable;
  } else
    return parentHostInstance.dispatchEvent(event);
};
FragmentInstance.prototype.focus = function(focusOptions) {
  traverseFragmentInstancesAndTextInstancesDeeply(
    this._fragmentFiber,
    setFocusOnFiberIfFocusable,
    focusOptions
  );
};
function setFocusOnFiberIfFocusable(fiber, focusOptions) {
  if (fiber.tag === 6)
    return !1;
  let instance = getInstanceFromHostFiber(fiber);
  return setFocusIfFocusable(instance, focusOptions);
}
FragmentInstance.prototype.focusLast = function(focusOptions) {
  let children = [];
  traverseFragmentInstancesAndTextInstancesDeeply(
    this._fragmentFiber,
    collectChildren,
    children
  );
  for (let i = children.length - 1; i >= 0; i--) {
    let child = children[i];
    if (setFocusOnFiberIfFocusable(child, focusOptions))
      break;
  }
};
function collectChildren(child, collection) {
  return collection.push(child), !1;
}
FragmentInstance.prototype.blur = function() {
  let parentHostFiber = getFragmentParentInstanceOrContainerFiber(
    this._fragmentFiber
  );
  if (parentHostFiber === null)
    return;
  let parentInstanceOrContainer = getInstanceFromHostFiber(parentHostFiber), activeElement3 = getOwnerDocumentFromRootContainer(
    parentInstanceOrContainer
  ).activeElement;
  activeElement3 !== null && traverseFragmentInstancesAndTextInstances(
    this._fragmentFiber,
    blurActiveElementWithinFragment,
    activeElement3
  );
};
function blurActiveElementWithinFragment(child, activeElement3) {
  if (child.tag === 6)
    return !1;
  let instance = getInstanceFromHostFiber(child);
  return instance === activeElement3 || instance.contains(activeElement3) ? (activeElement3.blur(), !0) : !1;
}
FragmentInstance.prototype.observeUsing = function(observer) {
  this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(observer), traverseFragmentInstancesAndTextInstances(
    this._fragmentFiber,
    observeChild,
    observer
  );
};
function observeChild(child, observer) {
  if (child.tag === 6)
    return !1;
  let instance = getInstanceFromHostFiber(child);
  return observer.observe(instance), !1;
}
FragmentInstance.prototype.unobserveUsing = function(observer) {
  let observers = this._observers;
  observers === null || !observers.has(observer) || (observers.delete(observer), traverseFragmentInstancesAndTextInstances(
    this._fragmentFiber,
    unobserveChild,
    observer
  ), unobservePendingChildren(this, observer));
};
function unobserveChild(child, observer) {
  if (child.tag === 6)
    return !1;
  let instance = getInstanceFromHostFiber(child);
  return observer.unobserve(instance), !1;
}
var pendingIntersectionUnobserves = [], intersectionUnobserveScheduled = !1;
function isIntersectionObserver(observer) {
  return typeof observer.rootMargin == "string";
}
function cancelPendingIntersectionUnobserve(fragmentInstance, observer, instance) {
  let writeIdx = 0;
  for (let i = 0; i < pendingIntersectionUnobserves.length; i++) {
    let pending = pendingIntersectionUnobserves[i];
    (pending.fragmentInstance !== fragmentInstance || pending.observer !== observer || pending.instance !== instance) && (pendingIntersectionUnobserves[writeIdx++] = pending);
  }
  pendingIntersectionUnobserves.length = writeIdx;
}
function unobservePendingChildren(fragmentInstance, observer) {
  let writeIdx = 0;
  for (let i = 0; i < pendingIntersectionUnobserves.length; i++) {
    let pending = pendingIntersectionUnobserves[i];
    pending.fragmentInstance === fragmentInstance && pending.observer === observer ? observer.unobserve(pending.instance) : pendingIntersectionUnobserves[writeIdx++] = pending;
  }
  pendingIntersectionUnobserves.length = writeIdx;
}
function schedulePendingIntersectionUnobserve(fragmentInstance, observer, instance) {
  pendingIntersectionUnobserves.push({
    fragmentInstance,
    observer,
    instance
  }), intersectionUnobserveScheduled || (intersectionUnobserveScheduled = !0, requestPostPaintCallback(() => {
    intersectionUnobserveScheduled = !1;
    let pending = pendingIntersectionUnobserves;
    pendingIntersectionUnobserves = [];
    for (let i = 0; i < pending.length; i++) {
      let item = pending[i];
      item.observer.unobserve(item.instance);
    }
  }));
}
FragmentInstance.prototype.getClientRects = function() {
  let rects = [];
  return traverseFragmentInstancesAndTextInstances(
    this._fragmentFiber,
    collectClientRects,
    rects
  ), rects;
};
function collectClientRects(child, rects) {
  if (child.tag === 6) {
    let textNode = child.stateNode, range = textNode.ownerDocument.createRange();
    range.selectNodeContents(textNode), rects.push.apply(rects, range.getClientRects());
  } else {
    let instance = getInstanceFromHostFiber(child);
    rects.push.apply(rects, instance.getClientRects());
  }
  return !1;
}
FragmentInstance.prototype.getRootNode = function(getRootNodeOptions) {
  let parentHostFiber = getFragmentParentInstanceOrContainerFiber(
    this._fragmentFiber
  );
  return parentHostFiber === null ? this : (
    // $FlowFixMe[incompatible-type] Flow expects Node
    getInstanceFromHostFiber(
      parentHostFiber
    ).getRootNode(getRootNodeOptions)
  );
};
FragmentInstance.prototype.compareDocumentPosition = function(otherNode) {
  let parentHostFiber = getFragmentParentInstanceOrContainerFiber(
    this._fragmentFiber
  );
  if (parentHostFiber === null)
    return Node.DOCUMENT_POSITION_DISCONNECTED;
  let children = [];
  traverseFragmentInstancesAndTextInstances(
    this._fragmentFiber,
    collectChildren,
    children
  );
  let parentHostInstance = getInstanceFromHostFiber(
    parentHostFiber
  );
  if (children.length === 0) {
    let emptyParentHostInstance = parentHostInstance;
    if (fiberIsPortaledIntoHost(this._fragmentFiber)) {
      let portalContainer = getFragmentPortalContainerInfo(
        this._fragmentFiber
      );
      portalContainer != null && (emptyParentHostInstance = portalContainer);
    }
    return compareDocumentPositionForEmptyFragment(
      this._fragmentFiber,
      emptyParentHostInstance,
      otherNode,
      getInstanceFromHostFiber
    );
  }
  let firstNode = getInstanceFromHostFiber(
    children[0]
  ), lastNode = getInstanceFromHostFiber(
    children[children.length - 1]
  ), parentHostInstanceFromDOM = fiberIsPortaledIntoHost(this._fragmentFiber) ? firstNode.parentElement : parentHostInstance;
  if (parentHostInstanceFromDOM == null)
    return Node.DOCUMENT_POSITION_DISCONNECTED;
  let firstNodeIsContained = parentHostInstanceFromDOM.compareDocumentPosition(firstNode) & Node.DOCUMENT_POSITION_CONTAINED_BY, lastNodeIsContained = parentHostInstanceFromDOM.compareDocumentPosition(lastNode) & Node.DOCUMENT_POSITION_CONTAINED_BY, firstResult = firstNode.compareDocumentPosition(otherNode), lastResult = lastNode.compareDocumentPosition(otherNode), otherNodeIsFirstOrLastChild = firstNodeIsContained && firstNode === otherNode || lastNodeIsContained && lastNode === otherNode, otherNodeIsFirstOrLastChildDisconnected = !firstNodeIsContained && firstNode === otherNode || !lastNodeIsContained && lastNode === otherNode, otherNodeIsWithinFirstOrLastChild = firstResult & Node.DOCUMENT_POSITION_CONTAINED_BY || lastResult & Node.DOCUMENT_POSITION_CONTAINED_BY, otherNodeIsBetweenFirstAndLastChildren = firstNodeIsContained && lastNodeIsContained && firstResult & Node.DOCUMENT_POSITION_FOLLOWING && lastResult & Node.DOCUMENT_POSITION_PRECEDING, result = Node.DOCUMENT_POSITION_DISCONNECTED;
  return otherNodeIsFirstOrLastChild || otherNodeIsWithinFirstOrLastChild || otherNodeIsBetweenFirstAndLastChildren ? result = Node.DOCUMENT_POSITION_CONTAINED_BY : otherNodeIsFirstOrLastChildDisconnected ? result = Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : result = firstResult, result & Node.DOCUMENT_POSITION_DISCONNECTED || result & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || validateDocumentPositionWithFiberTree(
    result,
    this._fragmentFiber,
    children[0],
    children[children.length - 1],
    otherNode
  ) ? result : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
};
function validateDocumentPositionWithFiberTree(documentPosition, fragmentFiber, precedingBoundaryFiber, followingBoundaryFiber, otherNode) {
  let otherFiber = getClosestInstanceFromNode(otherNode);
  if (documentPosition & Node.DOCUMENT_POSITION_CONTAINED_BY)
    return !!otherFiber && isFiberContainedByFragment(otherFiber, fragmentFiber);
  if (documentPosition & Node.DOCUMENT_POSITION_CONTAINS) {
    if (otherFiber === null) {
      let ownerDocument = otherNode.ownerDocument;
      return otherNode === ownerDocument || otherNode === ownerDocument.documentElement || otherNode === ownerDocument.body;
    }
    return isFragmentContainedByFiber(fragmentFiber, otherFiber);
  }
  return documentPosition & Node.DOCUMENT_POSITION_PRECEDING ? !!otherFiber && (otherFiber === precedingBoundaryFiber || isFiberPreceding(precedingBoundaryFiber, otherFiber)) : documentPosition & Node.DOCUMENT_POSITION_FOLLOWING ? !!otherFiber && (otherFiber === followingBoundaryFiber || isFiberFollowing(followingBoundaryFiber, otherFiber)) : !1;
}
function scrollTextNodeIntoView(textNode, resolvedAlignToTop) {
  let range = textNode.ownerDocument.createRange();
  range.selectNodeContents(textNode);
  let rect = range.getBoundingClientRect(), scrollY = resolvedAlignToTop ? window.scrollY + rect.top : window.scrollY + rect.bottom - window.innerHeight;
  window.scrollTo(window.scrollX + rect.left, scrollY);
}
FragmentInstance.prototype.scrollIntoView = function(alignToTop) {
  if (typeof alignToTop == "object")
    throw new Error(
      "FragmentInstance.scrollIntoView() does not support scrollIntoViewOptions. Use the alignToTop boolean instead."
    );
  let children = [];
  traverseFragmentInstancesAndTextInstances(
    this._fragmentFiber,
    collectChildren,
    children
  );
  let resolvedAlignToTop = alignToTop !== !1;
  if (children.length === 0) {
    let hostSiblings = getFragmentInstanceOrTextInstanceSiblings(
      this._fragmentFiber
    ), targetFiber = resolvedAlignToTop ? hostSiblings[1] || hostSiblings[0] || getFragmentParentInstanceOrContainerFiber(this._fragmentFiber) : hostSiblings[0] || hostSiblings[1];
    if (targetFiber === null)
      return;
    if (targetFiber.tag === 6) {
      let textNode = getInstanceFromHostFiber(targetFiber);
      scrollTextNodeIntoView(textNode, resolvedAlignToTop);
      return;
    }
    let target = getInstanceFromHostFiber(
      targetFiber
    );
    if (target.nodeType !== 9)
      if (target.nodeType === 11) {
        let fragment = target, host = "host" in fragment ? fragment.host : null;
        host !== null && host.scrollIntoView(alignToTop);
        return;
      } else
        target.scrollIntoView(alignToTop);
  }
  let i = resolvedAlignToTop ? children.length - 1 : 0;
  for (; i !== (resolvedAlignToTop ? -1 : children.length); ) {
    let child = children[i];
    if (child.tag === 6) {
      let textNode = getInstanceFromHostFiber(child);
      scrollTextNodeIntoView(textNode, resolvedAlignToTop), i += resolvedAlignToTop ? -1 : 1;
      continue;
    }
    getInstanceFromHostFiber(child).scrollIntoView(alignToTop), i += resolvedAlignToTop ? -1 : 1;
  }
};
function addFragmentHandleToFiber(child, fragmentInstance) {
  if (!0) {
    let instance = getInstanceFromHostFiber(
      child
    );
    addFragmentHandleToInstance(instance, fragmentInstance);
  }
  return !1;
}
function addFragmentHandleToInstance(instance, fragmentInstance) {
  instance.reactFragments == null && (instance.reactFragments = /* @__PURE__ */ new Set()), instance.reactFragments.add(fragmentInstance);
}
function createFragmentInstance(fragmentFiber) {
  let fragmentInstance = new FragmentInstance(fragmentFiber);
  return traverseFragmentInstancesAndTextInstances(
    fragmentFiber,
    addFragmentHandleToFiber,
    fragmentInstance
  ), fragmentInstance;
}
function updateFragmentInstanceFiber(fragmentFiber, instance) {
  instance._fragmentFiber = fragmentFiber;
}
function commitNewChildToFragmentInstance(childInstance, fragmentInstance) {
  let eventListeners = fragmentInstance._eventListeners;
  if (eventListeners !== null)
    for (let i = 0; i < eventListeners.length; i++) {
      let { type, attachedListener, optionsOrUseCapture } = eventListeners[i];
      childInstance.addEventListener(
        type,
        attachedListener,
        getAttachOptions(optionsOrUseCapture)
      );
    }
  if (childInstance.nodeType === 3)
    return;
  let instance = childInstance, observers = fragmentInstance._observers;
  observers !== null && observers.forEach((observer) => {
    cancelPendingIntersectionUnobserve(fragmentInstance, observer, instance), observer.observe(instance);
  }), addFragmentHandleToInstance(instance, fragmentInstance);
}
function deleteChildFromFragmentInstance(childInstance, fragmentInstance) {
  let eventListeners = fragmentInstance._eventListeners;
  if (eventListeners !== null)
    for (let i = 0; i < eventListeners.length; i++) {
      let { type, attachedListener, optionsOrUseCapture } = eventListeners[i];
      childInstance.removeEventListener(
        type,
        attachedListener,
        getAttachOptions(optionsOrUseCapture)
      );
    }
  if (childInstance.nodeType === 3)
    return;
  let instance = childInstance, observers = fragmentInstance._observers;
  observers !== null && observers.forEach((observer) => {
    isIntersectionObserver(observer) ? schedulePendingIntersectionUnobserve(
      fragmentInstance,
      observer,
      instance
    ) : observer.unobserve(instance);
  }), instance.reactFragments != null && instance.reactFragments.delete(fragmentInstance);
}
function clearContainer(container) {
  let nodeType = container.nodeType;
  if (nodeType === 9)
    clearContainerSparingly(container);
  else if (nodeType === 1)
    switch (container.nodeName) {
      case "HEAD":
      case "HTML":
      case "BODY":
        clearContainerSparingly(container);
        return;
      default:
        container.textContent = "";
    }
}
function clearContainerSparingly(container) {
  let node, nextNode = container.firstChild;
  for (nextNode && nextNode.nodeType === 10 && (nextNode = nextNode.nextSibling); nextNode; ) {
    switch (node = nextNode, nextNode = nextNode.nextSibling, node.nodeName) {
      case "HTML":
      case "HEAD":
      case "BODY": {
        let element = node;
        clearContainerSparingly(element), detachDeletedInstance(element);
        continue;
      }
      // Script tags are retained to avoid an edge case bug. Normally scripts will execute if they
      // are ever inserted into the DOM. However when streaming if a script tag is opened but not
      // yet closed some browsers create and insert the script DOM Node but the script cannot execute
      // yet until the closing tag is parsed. If something causes React to call clearContainer while
      // this DOM node is in the document but not yet executable the DOM node will be removed from the
      // document and when the script closing tag comes in the script will not end up running. This seems
      // to happen in Chrome/Firefox but not Safari at the moment though this is not necessarily specified
      // behavior so it could change in future versions of browsers. While leaving all scripts is broader
      // than strictly necessary this is the least amount of additional code to avoid this breaking
      // edge case.
      //
      // Style tags are retained because they may likely come from 3rd party scripts and extensions
      case "SCRIPT":
      case "STYLE":
        continue;
      // Stylesheet tags are retained because they may likely come from 3rd party scripts and extensions
      case "LINK":
        if (node.rel.toLowerCase() === "stylesheet")
          continue;
    }
    container.removeChild(node);
  }
}
function clearHead(head) {
  let node = head.firstChild;
  for (; node; ) {
    let nextNode = node.nextSibling, nodeName = node.nodeName;
    isMarkedHoistable(node) || nodeName === "SCRIPT" || nodeName === "STYLE" || nodeName === "LINK" && node.rel.toLowerCase() === "stylesheet" || head.removeChild(node), node = nextNode;
  }
}
var supportsHydration = !0;
function canHydrateInstance(instance, type, props, inRootOrSingleton) {
  for (; instance.nodeType === 1; ) {
    let element = instance, anyProps = props;
    if (element.nodeName.toLowerCase() !== type.toLowerCase()) {
      if (!inRootOrSingleton && !(element.nodeName === "INPUT" && element.type === "hidden"))
        return null;
    } else if (inRootOrSingleton) {
      if (!isMarkedHoistable(element))
        switch (type) {
          // case 'title':
          //We assume all titles are matchable. You should only have one in the Document, at least in a hoistable scope
          // and if you are a HostComponent with type title we must either be in an <svg> context or this title must have an `itemProp` prop.
          case "meta": {
            if (!element.hasAttribute("itemprop"))
              break;
            return element;
          }
          case "link": {
            let rel = element.getAttribute("rel");
            if (rel === "stylesheet" && element.hasAttribute("data-precedence"))
              break;
            if (rel !== anyProps.rel || element.getAttribute("href") !== (anyProps.href == null || anyProps.href === "" ? null : anyProps.href) || element.getAttribute("crossorigin") !== (anyProps.crossOrigin == null ? null : anyProps.crossOrigin) || element.getAttribute("title") !== (anyProps.title == null ? null : anyProps.title))
              break;
            return element;
          }
          case "style": {
            if (element.hasAttribute("data-precedence"))
              break;
            return element;
          }
          case "script": {
            let srcAttr = element.getAttribute("src");
            if ((srcAttr !== (anyProps.src == null ? null : anyProps.src) || element.getAttribute("type") !== (anyProps.type == null ? null : anyProps.type) || element.getAttribute("crossorigin") !== (anyProps.crossOrigin == null ? null : anyProps.crossOrigin)) && srcAttr && element.hasAttribute("async") && !element.hasAttribute("itemprop"))
              break;
            return element;
          }
          default:
            return element;
        }
    } else if (type === "input" && element.type === "hidden") {
      let name = anyProps.name == null ? null : "" + anyProps.name;
      if (!(anyProps.type !== "hidden" || element.getAttribute("name") !== name))
        return element;
    } else
      return element;
    let nextInstance = getNextHydratableSibling(element);
    if (nextInstance === null)
      break;
    instance = nextInstance;
  }
  return null;
}
function canHydrateTextInstance(instance, text, inRootOrSingleton) {
  if (text === "") return null;
  for (; instance.nodeType !== 3; ) {
    if (!(instance.nodeType === 1 && instance.nodeName === "INPUT" && instance.type === "hidden")) {
      if (!inRootOrSingleton)
        return null;
    }
    let nextInstance = getNextHydratableSibling(instance);
    if (nextInstance === null)
      return null;
    instance = nextInstance;
  }
  return instance;
}
function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
  for (; instance.nodeType !== 8; ) {
    if (!(instance.nodeType === 1 && instance.nodeName === "INPUT" && instance.type === "hidden")) {
      if (!inRootOrSingleton)
        return null;
    }
    let nextInstance = getNextHydratableSibling(instance);
    if (nextInstance === null)
      return null;
    instance = nextInstance;
  }
  return instance;
}
function canHydrateActivityInstance(instance, inRootOrSingleton) {
  let hydratableInstance = canHydrateHydrationBoundary(
    instance,
    inRootOrSingleton
  );
  return hydratableInstance !== null && hydratableInstance.data === ACTIVITY_START_DATA ? hydratableInstance : null;
}
function canHydrateSuspenseInstance(instance, inRootOrSingleton) {
  let hydratableInstance = canHydrateHydrationBoundary(
    instance,
    inRootOrSingleton
  );
  return hydratableInstance !== null && hydratableInstance.data !== ACTIVITY_START_DATA ? hydratableInstance : null;
}
function isSuspenseInstancePending(instance) {
  return instance.data === SUSPENSE_PENDING_START_DATA || instance.data === SUSPENSE_QUEUED_START_DATA;
}
function isSuspenseInstanceFallback(instance) {
  return instance.data === SUSPENSE_FALLBACK_START_DATA || instance.data === SUSPENSE_PENDING_START_DATA && instance.ownerDocument.readyState !== DOCUMENT_READY_STATE_LOADING;
}
function getSuspenseInstanceFallbackErrorDetails(instance) {
  let dataset = instance.nextSibling && instance.nextSibling.dataset, digest, message, stack, componentStack;
  return dataset && (digest = dataset.dgst), {
    digest
  };
}
function registerSuspenseInstanceRetry(instance, callback) {
  let ownerDocument = instance.ownerDocument;
  if (instance.data === SUSPENSE_QUEUED_START_DATA)
    instance._reactRetry = callback;
  else if (
    // The Fizz runtime must have put this boundary into client render or complete
    // state after the render finished but before it committed. We need to call the
    // callback now rather than wait
    instance.data !== SUSPENSE_PENDING_START_DATA || // The boundary is still in pending status but the document has finished loading
    // before we could register the event handler that would have scheduled the retry
    // on load so we call the callback now.
    ownerDocument.readyState !== DOCUMENT_READY_STATE_LOADING
  )
    callback();
  else {
    let listener = () => {
      callback(), ownerDocument.removeEventListener("DOMContentLoaded", listener);
    };
    ownerDocument.addEventListener("DOMContentLoaded", listener), instance._reactRetry = listener;
  }
}
function canHydrateFormStateMarker(instance, inRootOrSingleton) {
  for (; instance.nodeType !== 8; ) {
    if (!inRootOrSingleton)
      return null;
    let nextInstance = getNextHydratableSibling(instance);
    if (nextInstance === null)
      return null;
    instance = nextInstance;
  }
  let nodeData = instance.data;
  return nodeData === FORM_STATE_IS_MATCHING || nodeData === FORM_STATE_IS_NOT_MATCHING ? instance : null;
}
function isFormStateMarkerMatching(markerInstance) {
  return markerInstance.data === FORM_STATE_IS_MATCHING;
}
function getNextHydratable(node) {
  for (; node != null; node = node.nextSibling) {
    let nodeType = node.nodeType;
    if (nodeType === 1 || nodeType === 3)
      break;
    if (nodeType === 8) {
      let data = node.data;
      if (data === SUSPENSE_START_DATA || data === SUSPENSE_FALLBACK_START_DATA || data === SUSPENSE_PENDING_START_DATA || data === SUSPENSE_QUEUED_START_DATA || data === ACTIVITY_START_DATA || data === FORM_STATE_IS_MATCHING || data === FORM_STATE_IS_NOT_MATCHING)
        break;
      if (data === SUSPENSE_END_DATA || data === ACTIVITY_END_DATA)
        return null;
    }
  }
  return node;
}
function getNextHydratableSibling(instance) {
  return getNextHydratable(instance.nextSibling);
}
function getFirstHydratableChild(parentInstance) {
  return getNextHydratable(parentInstance.firstChild);
}
function getFirstHydratableChildWithinContainer(parentContainer) {
  let parentElement;
  return parentContainer.nodeType === 9 ? parentElement = parentContainer.body : parentContainer.nodeName === "HTML" ? parentElement = parentContainer.ownerDocument.body : parentElement = parentContainer, getNextHydratable(parentElement.firstChild);
}
function getFirstHydratableChildWithinActivityInstance(parentInstance) {
  return getNextHydratable(parentInstance.nextSibling);
}
function getFirstHydratableChildWithinSuspenseInstance(parentInstance) {
  return getNextHydratable(parentInstance.nextSibling);
}
var previousHydratableOnEnteringScopedSingleton = null;
function getFirstHydratableChildWithinSingleton(type, singletonInstance, currentHydratableInstance) {
  return isSingletonScope(type) ? (previousHydratableOnEnteringScopedSingleton = currentHydratableInstance, getNextHydratable(singletonInstance.firstChild)) : currentHydratableInstance;
}
function getNextHydratableSiblingAfterSingleton(type, currentHydratableInstance) {
  if (isSingletonScope(type)) {
    let previousHydratableInstance = previousHydratableOnEnteringScopedSingleton;
    return previousHydratableOnEnteringScopedSingleton = null, previousHydratableInstance;
  } else
    return currentHydratableInstance;
}
function validateHydratableInstance(type, props, hostContext) {
  return !0;
}
function hydrateInstance(instance, type, props, hostContext, internalInstanceHandle) {
  return precacheFiberNode(internalInstanceHandle, instance), updateFiberProps(instance, props), hydrateProperties(instance, type, props, hostContext);
}
function validateHydratableTextInstance(text, hostContext) {
  return !0;
}
function hydrateTextInstance(textInstance, text, internalInstanceHandle, parentInstanceProps) {
  return precacheFiberNode(internalInstanceHandle, textInstance), hydrateText(textInstance, text, parentInstanceProps);
}
function hydrateActivityInstance(activityInstance, internalInstanceHandle) {
  precacheFiberNode(internalInstanceHandle, activityInstance);
}
function hydrateSuspenseInstance(suspenseInstance, internalInstanceHandle) {
  precacheFiberNode(internalInstanceHandle, suspenseInstance);
}
function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
  let node = hydrationInstance.nextSibling, depth = 0;
  for (; node; ) {
    if (node.nodeType === 8) {
      let data = node.data;
      if (data === SUSPENSE_END_DATA || data === ACTIVITY_END_DATA) {
        if (depth === 0)
          return getNextHydratableSibling(node);
        depth--;
      } else (data === SUSPENSE_START_DATA || data === SUSPENSE_FALLBACK_START_DATA || data === SUSPENSE_PENDING_START_DATA || data === SUSPENSE_QUEUED_START_DATA || data === ACTIVITY_START_DATA) && depth++;
    }
    node = node.nextSibling;
  }
  return null;
}
function getNextHydratableInstanceAfterActivityInstance(activityInstance) {
  return getNextHydratableInstanceAfterHydrationBoundary(activityInstance);
}
function getNextHydratableInstanceAfterSuspenseInstance(suspenseInstance) {
  return getNextHydratableInstanceAfterHydrationBoundary(suspenseInstance);
}
function getParentHydrationBoundary(targetInstance) {
  let node = targetInstance.previousSibling, depth = 0;
  for (; node; ) {
    if (node.nodeType === 8) {
      let data = node.data;
      if (data === SUSPENSE_START_DATA || data === SUSPENSE_FALLBACK_START_DATA || data === SUSPENSE_PENDING_START_DATA || data === SUSPENSE_QUEUED_START_DATA || data === ACTIVITY_START_DATA) {
        if (depth === 0)
          return node;
        depth--;
      } else (data === SUSPENSE_END_DATA || data === ACTIVITY_END_DATA) && depth++;
    }
    node = node.previousSibling;
  }
  return null;
}
function commitHydratedContainer(container) {
  retryIfBlockedOn(container);
}
function commitHydratedActivityInstance(activityInstance) {
  retryIfBlockedOn(activityInstance);
}
function commitHydratedSuspenseInstance(suspenseInstance) {
  retryIfBlockedOn(suspenseInstance);
}
function flushHydrationEvents() {
  !1;
}
function shouldDeleteUnhydratedTailInstances(parentType) {
  return parentType !== "form" && parentType !== "button";
}
function setFocusIfFocusable(node, focusOptions) {
  let element = node;
  if (element.ownerDocument.activeElement === element)
    return !0;
  let didFocus = !1, handleFocus = () => {
    didFocus = !0;
  };
  try {
    element.ownerDocument.addEventListener("focus", handleFocus, !0), (element.focus || HTMLElement.prototype.focus).call(element, focusOptions);
  } finally {
    element.ownerDocument.removeEventListener("focus", handleFocus, !0);
  }
  return didFocus;
}
function requestPostPaintCallback(callback) {
  localRequestAnimationFrame(() => {
    localRequestAnimationFrame((time) => callback(time));
  });
}
var supportsSingletons = !0;
function isHostSingletonType(type) {
  return type === "html" || type === "head" || type === "body";
}
function resolveSingletonInstance(type, props, rootContainerInstance, hostContext, validateDOMNestingDev) {
  let ownerDocument = getOwnerDocumentFromRootContainer(
    rootContainerInstance
  );
  switch (type) {
    case "html": {
      let documentElement = ownerDocument.documentElement;
      if (!documentElement)
        throw new Error(
          "React expected an <html> element (document.documentElement) to exist in the Document but one was not found. React never removes the documentElement for any Document it renders into so the cause is likely in some other script running on this page."
        );
      return documentElement;
    }
    case "head": {
      let head = ownerDocument.head;
      if (!head)
        throw new Error(
          "React expected a <head> element (document.head) to exist in the Document but one was not found. React never removes the head for any Document it renders into so the cause is likely in some other script running on this page."
        );
      return head;
    }
    case "body": {
      let body = ownerDocument.body;
      if (!body)
        throw new Error(
          "React expected a <body> element (document.body) to exist in the Document but one was not found. React never removes the body for any Document it renders into so the cause is likely in some other script running on this page."
        );
      return body;
    }
    default:
      throw new Error(
        "resolveSingletonInstance was called with an element type that is not supported. This is a bug in React."
      );
  }
}
function acquireSingletonInstance(type, props, instance, internalInstanceHandle) {
  let attributes = instance.attributes;
  for (; attributes.length; )
    instance.removeAttributeNode(attributes[0]);
  setInitialProperties(instance, type, props), precacheFiberNode(internalInstanceHandle, instance), updateFiberProps(instance, props);
}
function releaseSingletonInstance(instance, type, props) {
  clearSingletonProperties(instance, type, props), props.dangerouslySetInnerHTML != null && (instance.textContent = ""), clearClickListener(instance), detachDeletedInstance(instance);
}
function clearSingletonPreambleContribution(instance) {
  let attributes = instance.attributes;
  for (; attributes.length; )
    instance.removeAttributeNode(attributes[0]);
  detachDeletedInstance(instance);
}
var supportsResources = !0, NotLoaded = (
  /*       */
  0
), Loaded = (
  /*          */
  1
), Errored = (
  /*         */
  2
), Settled = (
  /*         */
  3
), Inserted = (
  /*        */
  4
);
function prepareToCommitHoistables() {
  tagCaches = null;
}
var preloadPropsMap = /* @__PURE__ */ new Map(), preconnectsSet = /* @__PURE__ */ new Set();
function getHoistableRoot(container) {
  if (typeof container.getRootNode == "function") {
    let rootNode = container.getRootNode();
    if (rootNode.nodeType === 9 || rootNode.nodeType === 11)
      return rootNode;
  }
  return container.nodeType === 9 ? container : container.ownerDocument;
}
function getCurrentResourceRoot() {
  let currentContainer = getCurrentRootHostContainer();
  return currentContainer ? getHoistableRoot(currentContainer) : null;
}
function getDocumentFromRoot(root2) {
  return root2.ownerDocument || root2;
}
var previousDispatcher = ReactDOMSharedInternals_default.d;
ReactDOMSharedInternals_default.d = {
  f: flushSyncWork3,
  r: requestFormReset2,
  D: prefetchDNS,
  C: preconnect,
  L: preload,
  m: preloadModule,
  X: preinitScript,
  S: preinitStyle,
  M: preinitModuleScript
};
function flushSyncWork3() {
  if (!0) {
    let previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork();
    return previousWasRendering || wasRendering;
  } else
    throw new Error(
      "flushSyncWork should not be called from builds that support legacy mode. This is a bug in React."
    );
}
function requestFormReset2(form) {
  let formInst = getInstanceFromNode(form);
  formInst !== null && formInst.tag === 5 && formInst.type === "form" ? requestFormReset(formInst) : previousDispatcher.r(
    /* requestFormReset */
    form
  );
}
var globalDocument = typeof document > "u" ? null : document;
function getGlobalDocument() {
  return globalDocument;
}
function preconnectAs(rel, href, crossOrigin) {
  let ownerDocument = getGlobalDocument();
  if (ownerDocument && typeof href == "string" && href) {
    let limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href), key = `link[rel="${rel}"][href="${limitedEscapedHref}"]`;
    if (typeof crossOrigin == "string" && (key += `[crossorigin="${crossOrigin}"]`), !preconnectsSet.has(key)) {
      preconnectsSet.add(key);
      let preconnectProps = { rel, crossOrigin, href };
      if (ownerDocument.querySelector(key) === null) {
        let instance = ownerDocument.createElement("link");
        setInitialProperties(instance, "link", preconnectProps), markNodeAsHoistable(instance), ownerDocument.head.appendChild(instance);
      }
    }
  }
}
function prefetchDNS(href) {
  previousDispatcher.D(
    /* prefetchDNS */
    href
  ), preconnectAs("dns-prefetch", href, null);
}
function preconnect(href, crossOrigin) {
  previousDispatcher.C(
    /* preconnect */
    href,
    crossOrigin
  ), preconnectAs("preconnect", href, crossOrigin);
}
function preload(href, as, options) {
  previousDispatcher.L(
    /* preload */
    href,
    as,
    options
  );
  let ownerDocument = getGlobalDocument();
  if (ownerDocument && href && as) {
    let preloadSelector = `link[rel="preload"][as="${escapeSelectorAttributeValueInsideDoubleQuotes(
      as
    )}"]`;
    as === "image" ? options && options.imageSrcSet ? (preloadSelector += `[imagesrcset="${escapeSelectorAttributeValueInsideDoubleQuotes(
      options.imageSrcSet
    )}"]`, typeof options.imageSizes == "string" && (preloadSelector += `[imagesizes="${escapeSelectorAttributeValueInsideDoubleQuotes(
      options.imageSizes
    )}"]`)) : preloadSelector += `[href="${escapeSelectorAttributeValueInsideDoubleQuotes(
      href
    )}"]` : preloadSelector += `[href="${escapeSelectorAttributeValueInsideDoubleQuotes(
      href
    )}"]`;
    let key = preloadSelector;
    switch (as) {
      case "style":
        key = getStyleKey(href);
        break;
      case "script":
        key = getScriptKey(href);
        break;
    }
    if (!preloadPropsMap.has(key)) {
      let preloadProps = Object.assign(
        {
          rel: "preload",
          // There is a bug in Safari where imageSrcSet is not respected on preload links
          // so we omit the href here if we have imageSrcSet b/c safari will load the wrong image.
          // This harms older browers that do not support imageSrcSet by making their preloads not work
          // but this population is shrinking fast and is already small so we accept this tradeoff.
          href: as === "image" && options && options.imageSrcSet ? void 0 : href,
          as
        },
        options
      );
      if (preloadPropsMap.set(key, preloadProps), ownerDocument.querySelector(preloadSelector) === null) {
        if (as === "style" && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)))
          return;
        if (as === "script" && ownerDocument.querySelector(getScriptSelectorFromKey(key)))
          return;
        let instance = ownerDocument.createElement("link");
        setInitialProperties(instance, "link", preloadProps), as === "style" && (markNodeAsPendingLoad(instance), instance.onload = instance.onerror = () => {
          clearPendingLoadOnNode(instance);
        }), markNodeAsHoistable(instance), ownerDocument.head.appendChild(instance);
      }
    }
  }
}
function preloadModule(href, options) {
  previousDispatcher.m(
    /* preloadModule */
    href,
    options
  );
  let ownerDocument = getGlobalDocument();
  if (ownerDocument && href) {
    let as = options && typeof options.as == "string" ? options.as : "script", preloadSelector = `link[rel="modulepreload"][as="${escapeSelectorAttributeValueInsideDoubleQuotes(
      as
    )}"][href="${escapeSelectorAttributeValueInsideDoubleQuotes(href)}"]`, key = preloadSelector;
    switch (as) {
      case "audioworklet":
      case "paintworklet":
      case "serviceworker":
      case "sharedworker":
      case "worker":
      case "script": {
        key = getScriptKey(href);
        break;
      }
    }
    if (!preloadPropsMap.has(key)) {
      let props = Object.assign(
        {
          rel: "modulepreload",
          href
        },
        options
      );
      if (preloadPropsMap.set(key, props), ownerDocument.querySelector(preloadSelector) === null) {
        switch (as) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (ownerDocument.querySelector(getScriptSelectorFromKey(key)))
              return;
        }
        let instance = ownerDocument.createElement("link");
        setInitialProperties(instance, "link", props), markNodeAsHoistable(instance), ownerDocument.head.appendChild(instance);
      }
    }
  }
}
function preinitStyle(href, precedence, options) {
  previousDispatcher.S(
    /* preinitStyle */
    href,
    precedence,
    options
  );
  let ownerDocument = getGlobalDocument();
  if (ownerDocument && href) {
    let styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
    precedence = precedence || "default";
    let resource = styles.get(key);
    if (resource)
      return;
    let state = {
      loading: NotLoaded,
      preload: null
    }, instance = ownerDocument.querySelector(
      getStylesheetSelectorFromKey(key)
    );
    if (instance)
      state.loading = Loaded | Inserted;
    else {
      let stylesheetProps = Object.assign(
        {
          rel: "stylesheet",
          href,
          "data-precedence": precedence
        },
        options
      ), preloadProps = preloadPropsMap.get(key);
      preloadProps && adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps);
      let link = instance = ownerDocument.createElement("link");
      markNodeAsHoistable(link), setInitialProperties(link, "link", stylesheetProps), link._p = new Promise((resolve, reject) => {
        link.onload = resolve, link.onerror = reject;
      }), link.addEventListener("load", () => {
        state.loading |= Loaded;
      }), link.addEventListener("error", () => {
        state.loading |= Errored;
      }), state.loading |= Inserted, insertStylesheet(instance, precedence, ownerDocument);
    }
    resource = {
      type: "stylesheet",
      instance,
      count: 1,
      state
    }, styles.set(key, resource);
    return;
  }
}
function preinitScript(src, options) {
  previousDispatcher.X(
    /* preinitScript */
    src,
    options
  );
  let ownerDocument = getGlobalDocument();
  if (ownerDocument && src) {
    let scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
    if (resource)
      return;
    let instance = ownerDocument.querySelector(
      getScriptSelectorFromKey(key)
    );
    if (!instance) {
      let scriptProps = Object.assign(
        {
          src,
          async: !0
        },
        options
      ), preloadProps = preloadPropsMap.get(key);
      preloadProps && adoptPreloadPropsForScript(scriptProps, preloadProps), instance = ownerDocument.createElement("script"), markNodeAsHoistable(instance), setInitialProperties(instance, "link", scriptProps), ownerDocument.head.appendChild(instance);
    }
    resource = {
      type: "script",
      instance,
      count: 1,
      state: null
    }, scripts.set(key, resource);
    return;
  }
}
function preinitModuleScript(src, options) {
  previousDispatcher.M(
    /* preinitModuleScript */
    src,
    options
  );
  let ownerDocument = getGlobalDocument();
  if (ownerDocument && src) {
    let scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
    if (resource)
      return;
    let instance = ownerDocument.querySelector(
      getScriptSelectorFromKey(key)
    );
    if (!instance) {
      let scriptProps = Object.assign(
        {
          src,
          async: !0,
          type: "module"
        },
        options
      ), preloadProps = preloadPropsMap.get(key);
      preloadProps && adoptPreloadPropsForScript(scriptProps, preloadProps), instance = ownerDocument.createElement("script"), markNodeAsHoistable(instance), setInitialProperties(instance, "link", scriptProps), ownerDocument.head.appendChild(instance);
    }
    resource = {
      type: "script",
      instance,
      count: 1,
      state: null
    }, scripts.set(key, resource);
    return;
  }
}
function getResource(type, currentProps, pendingProps, currentResource) {
  let resourceRoot = getCurrentResourceRoot();
  if (!resourceRoot)
    throw new Error(
      '"resourceRoot" was expected to exist. This is a bug in React.'
    );
  switch (type) {
    case "meta":
    case "title":
      return null;
    case "style": {
      if (typeof pendingProps.precedence == "string" && typeof pendingProps.href == "string") {
        let key = getStyleKey(pendingProps.href), styles = getResourcesFromRoot(resourceRoot).hoistableStyles, resource = styles.get(key);
        return resource || (resource = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, styles.set(key, resource)), resource;
      }
      return {
        type: "void",
        instance: null,
        count: 0,
        state: null
      };
    }
    case "link":
      if (pendingProps.rel === "stylesheet" && typeof pendingProps.href == "string" && typeof pendingProps.precedence == "string") {
        let qualifiedProps = pendingProps, key = getStyleKey(qualifiedProps.href), styles = getResourcesFromRoot(resourceRoot).hoistableStyles, resource = styles.get(key);
        if (!resource) {
          let ownerDocument = getDocumentFromRoot(resourceRoot);
          resource = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: {
              loading: NotLoaded,
              preload: null
            }
          }, styles.set(key, resource);
          let instance = ownerDocument.querySelector(
            getStylesheetSelectorFromKey(key)
          );
          if (instance)
            instance._p || (resource.instance = instance, resource.state.loading = Loaded | Inserted);
          else {
            let preloadProps = preloadPropsMap.get(key);
            preloadProps || (preloadProps = preloadPropsFromStylesheet(qualifiedProps), preloadPropsMap.set(key, preloadProps)), preloadStylesheet(ownerDocument, key, preloadProps, resource.state);
          }
        }
        if (currentProps && currentResource === null) {
          let diff = "";
          throw new Error(
            "Expected <link> not to update to be updated to a stylesheet with precedence. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + diff
          );
        }
        return resource;
      } else {
        if (currentProps && currentResource !== null) {
          let diff = "";
          throw new Error(
            "Expected stylesheet with precedence to not be updated to a different kind of <link>. Check the `rel`, `href`, and `precedence` props of this component. Alternatively, check whether two different <link> components render in the same slot or share the same key." + diff
          );
        }
        return null;
      }
    case "script": {
      let async = pendingProps.async, src = pendingProps.src;
      if (typeof src == "string" && async && typeof async != "function" && typeof async != "symbol") {
        let key = getScriptKey(src), scripts = getResourcesFromRoot(resourceRoot).hoistableScripts, resource = scripts.get(key);
        return resource || (resource = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, scripts.set(key, resource)), resource;
      }
      return {
        type: "void",
        instance: null,
        count: 0,
        state: null
      };
    }
    default:
      throw new Error(
        `getResource encountered a type it did not expect: "${type}". this is a bug in React.`
      );
  }
}
function styleTagPropsFromRawProps(rawProps) {
  return {
    ...rawProps,
    "data-href": rawProps.href,
    "data-precedence": rawProps.precedence,
    href: null,
    precedence: null
  };
}
function getStyleKey(href) {
  return `href="${escapeSelectorAttributeValueInsideDoubleQuotes(href)}"`;
}
function getStyleTagSelector(href) {
  return `style[data-href~="${escapeSelectorAttributeValueInsideDoubleQuotes(href)}"]`;
}
function getStylesheetSelectorFromKey(key) {
  return `link[rel="stylesheet"][${key}]`;
}
function getPreloadStylesheetSelectorFromKey(key) {
  return `link[rel="preload"][as="style"][${key}]`;
}
function stylesheetPropsFromRawProps(rawProps) {
  return {
    ...rawProps,
    "data-precedence": rawProps.precedence,
    precedence: null
  };
}
function preloadStylesheet(ownerDocument, key, preloadProps, state) {
  let instance = ownerDocument.querySelector(
    getPreloadStylesheetSelectorFromKey(key)
  );
  if (instance) {
    if (!isNodePendingLoad(instance)) {
      state.loading = Loaded;
      return;
    }
  } else
    instance = ownerDocument.createElement("link"), markNodeAsPendingLoad(instance), instance.onload = instance.onerror = clearPendingLoadOnNode.bind(
      null,
      instance
    ), setInitialProperties(instance, "link", preloadProps), markNodeAsHoistable(instance), ownerDocument.head.appendChild(instance);
  state.preload = instance, instance.addEventListener("load", () => state.loading |= Loaded), instance.addEventListener("error", () => state.loading |= Errored);
}
function preloadPropsFromStylesheet(props) {
  return {
    rel: "preload",
    as: "style",
    href: props.href,
    crossOrigin: props.crossOrigin,
    integrity: props.integrity,
    media: props.media,
    hrefLang: props.hrefLang,
    referrerPolicy: props.referrerPolicy
  };
}
function getScriptKey(src) {
  return `[src="${escapeSelectorAttributeValueInsideDoubleQuotes(src)}"]`;
}
function getScriptSelectorFromKey(key) {
  return "script[async]" + key;
}
function acquireResource(hoistableRoot, resource, props) {
  if (resource.count++, resource.instance === null)
    switch (resource.type) {
      case "style": {
        let qualifiedProps = props, instance = hoistableRoot.querySelector(
          getStyleTagSelector(qualifiedProps.href)
        );
        if (instance)
          return resource.instance = instance, markNodeAsHoistable(instance), instance;
        let styleProps = styleTagPropsFromRawProps(props);
        return instance = getDocumentFromRoot(hoistableRoot).createElement("style"), markNodeAsHoistable(instance), setInitialProperties(instance, "style", styleProps), insertStylesheet(instance, qualifiedProps.precedence, hoistableRoot), resource.instance = instance, instance;
      }
      case "stylesheet": {
        let qualifiedProps = props, key = getStyleKey(qualifiedProps.href), instance = hoistableRoot.querySelector(
          getStylesheetSelectorFromKey(key)
        );
        if (instance)
          return resource.state.loading |= Inserted, resource.instance = instance, markNodeAsHoistable(instance), instance;
        let stylesheetProps = stylesheetPropsFromRawProps(props), preloadProps = preloadPropsMap.get(key);
        preloadProps && adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps), instance = getDocumentFromRoot(hoistableRoot).createElement("link"), markNodeAsHoistable(instance);
        let linkInstance = instance;
        return linkInstance._p = new Promise((resolve, reject) => {
          linkInstance.onload = resolve, linkInstance.onerror = reject;
        }), setInitialProperties(instance, "link", stylesheetProps), resource.state.loading |= Inserted, insertStylesheet(instance, qualifiedProps.precedence, hoistableRoot), resource.instance = instance, instance;
      }
      case "script": {
        let borrowedScriptProps = props, key = getScriptKey(borrowedScriptProps.src), instance = hoistableRoot.querySelector(
          getScriptSelectorFromKey(key)
        );
        if (instance)
          return resource.instance = instance, markNodeAsHoistable(instance), instance;
        let scriptProps = borrowedScriptProps, preloadProps = preloadPropsMap.get(key);
        preloadProps && (scriptProps = { ...borrowedScriptProps }, adoptPreloadPropsForScript(scriptProps, preloadProps));
        let ownerDocument = getDocumentFromRoot(hoistableRoot);
        return instance = ownerDocument.createElement("script"), markNodeAsHoistable(instance), setInitialProperties(instance, "link", scriptProps), ownerDocument.head.appendChild(instance), resource.instance = instance, instance;
      }
      case "void":
        return null;
      default:
        throw new Error(
          `acquireResource encountered a resource type it did not expect: "${resource.type}". this is a bug in React.`
        );
    }
  else if (resource.type === "stylesheet" && (resource.state.loading & Inserted) === NotLoaded) {
    let qualifiedProps = props, instance = resource.instance;
    resource.state.loading |= Inserted, insertStylesheet(instance, qualifiedProps.precedence, hoistableRoot);
  }
  return resource.instance;
}
function releaseResource(resource) {
  resource.count--;
}
function insertStylesheet(instance, precedence, root2) {
  let nodes = root2.querySelectorAll(
    'link[rel="stylesheet"][data-precedence],style[data-precedence]'
  ), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last;
  for (let i = 0; i < nodes.length; i++) {
    let node = nodes[i];
    if (node.dataset.precedence === precedence)
      prior = node;
    else if (prior !== last)
      break;
  }
  if (prior)
    prior.parentNode.insertBefore(instance, prior.nextSibling);
  else {
    let parent = root2.nodeType === 9 ? root2.head : root2;
    parent.insertBefore(instance, parent.firstChild);
  }
}
function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
  stylesheetProps.crossOrigin == null && (stylesheetProps.crossOrigin = preloadProps.crossOrigin), stylesheetProps.referrerPolicy == null && (stylesheetProps.referrerPolicy = preloadProps.referrerPolicy), stylesheetProps.title == null && (stylesheetProps.title = preloadProps.title);
}
function adoptPreloadPropsForScript(scriptProps, preloadProps) {
  scriptProps.crossOrigin == null && (scriptProps.crossOrigin = preloadProps.crossOrigin), scriptProps.referrerPolicy == null && (scriptProps.referrerPolicy = preloadProps.referrerPolicy), scriptProps.integrity == null && (scriptProps.integrity = preloadProps.integrity);
}
var tagCaches = null;
function hydrateHoistable(hoistableRoot, type, props, internalInstanceHandle) {
  let ownerDocument = getDocumentFromRoot(hoistableRoot), instance = null;
  getInstance: switch (type) {
    case "title":
      return instance = ownerDocument.getElementsByTagName("title")[0], (!instance || isOwnedInstance(instance) || instance.namespaceURI === SVG_NAMESPACE || instance.hasAttribute("itemprop")) && (instance = ownerDocument.createElement(type), ownerDocument.head.insertBefore(
        instance,
        ownerDocument.querySelector("head > title")
      )), setInitialProperties(instance, type, props), precacheFiberNode(internalInstanceHandle, instance), markNodeAsHoistable(instance), instance;
    case "link": {
      let cache = getHydratableHoistableCache("link", "href", ownerDocument), key = type + (props.href || ""), maybeNodes = cache.get(key);
      if (maybeNodes) {
        let nodes = maybeNodes;
        for (let i = 0; i < nodes.length; i++) {
          let node = nodes[i];
          if (!(node.getAttribute("href") !== (props.href == null || props.href === "" ? null : props.href) || node.getAttribute("rel") !== (props.rel == null ? null : props.rel) || node.getAttribute("title") !== (props.title == null ? null : props.title) || node.getAttribute("crossorigin") !== (props.crossOrigin == null ? null : props.crossOrigin))) {
            instance = node, nodes.splice(i, 1);
            break getInstance;
          }
        }
      }
      instance = ownerDocument.createElement(type), setInitialProperties(instance, type, props), ownerDocument.head.appendChild(instance);
      break;
    }
    case "meta": {
      let cache = getHydratableHoistableCache(
        "meta",
        "content",
        ownerDocument
      ), key = type + (props.content || ""), maybeNodes = cache.get(key);
      if (maybeNodes) {
        let nodes = maybeNodes;
        for (let i = 0; i < nodes.length; i++) {
          let node = nodes[i];
          if (!(node.getAttribute("content") !== (props.content == null ? null : "" + props.content) || node.getAttribute("name") !== (props.name == null ? null : props.name) || node.getAttribute("property") !== (props.property == null ? null : props.property) || node.getAttribute("http-equiv") !== (props.httpEquiv == null ? null : props.httpEquiv) || node.getAttribute("charset") !== (props.charSet == null ? null : props.charSet))) {
            instance = node, nodes.splice(i, 1);
            break getInstance;
          }
        }
      }
      instance = ownerDocument.createElement(type), setInitialProperties(instance, type, props), ownerDocument.head.appendChild(instance);
      break;
    }
    default:
      throw new Error(
        `getNodesForType encountered a type it did not expect: "${type}". This is a bug in React.`
      );
  }
  return precacheFiberNode(internalInstanceHandle, instance), markNodeAsHoistable(instance), instance;
}
function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
  let cache, caches;
  if (tagCaches === null)
    cache = /* @__PURE__ */ new Map(), caches = tagCaches = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache);
  else {
    caches = tagCaches;
    let maybeCache = caches.get(ownerDocument);
    maybeCache ? cache = maybeCache : (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
  }
  if (cache.has(type))
    return cache;
  cache.set(type, null);
  let nodes = ownerDocument.getElementsByTagName(type);
  for (let i = 0; i < nodes.length; i++) {
    let node = nodes[i];
    if (!isOwnedInstance(node) && (type !== "link" || node.getAttribute("rel") !== "stylesheet") && node.namespaceURI !== SVG_NAMESPACE) {
      let nodeKey = node.getAttribute(keyAttribute) || "", key = type + nodeKey, existing = cache.get(key);
      existing ? existing.push(node) : cache.set(key, [node]);
    }
  }
  return cache;
}
function mountHoistable(hoistableRoot, type, instance) {
  let ownerDocument = getDocumentFromRoot(hoistableRoot);
  ownerDocument.head.insertBefore(
    instance,
    type === "title" ? ownerDocument.querySelector("head > title") : null
  );
}
function unmountHoistable(instance) {
  instance.parentNode.removeChild(instance);
}
function isHostHoistableType(type, props, hostContext) {
  let outsideHostContainerContext, hostContextProd;
  if (hostContextProd = hostContext, hostContextProd === HostContextNamespaceSvg || props.itemProp != null)
    return !1;
  switch (type) {
    case "meta":
    case "title":
      return !0;
    case "style":
      return !(typeof props.precedence != "string" || typeof props.href != "string" || props.href === "");
    case "link": {
      if (typeof props.rel != "string" || typeof props.href != "string" || props.href === "" || props.onLoad || props.onError)
        return !1;
      if (props.rel === "stylesheet") {
        let { precedence, disabled } = props;
        return typeof precedence == "string" && disabled == null;
      } else
        return !0;
    }
    case "script":
      return !(!(props.async && typeof props.async != "function" && typeof props.async != "symbol") || props.onLoad || props.onError || !props.src || typeof props.src != "string");
    case "noscript":
    case "template":
      return !1;
  }
  return !1;
}
function maySuspendCommit(type, props) {
  return !!1 && !!0 ? !1 : type === "img" && props.src != null && props.src !== "" && props.onLoad == null && props.loading !== "lazy";
}
function maySuspendCommitOnUpdate(type, oldProps, newProps) {
  return maySuspendCommit(type, newProps) && (newProps.src !== oldProps.src || newProps.srcSet !== oldProps.srcSet);
}
function maySuspendCommitInSyncRender(type, props) {
  return !1;
}
function mayResourceSuspendCommit(resource) {
  return resource.type === "stylesheet" && (resource.state.loading & Inserted) === NotLoaded;
}
function preloadInstance(instance, type, props) {
  return !!instance.complete;
}
function preloadResource(resource) {
  return !(resource.type === "stylesheet" && (resource.state.loading & Settled) === NotLoaded);
}
function startSuspendingCommit() {
  return {
    stylesheets: null,
    count: 0,
    imgCount: 0,
    imgBytes: 0,
    suspenseyImages: [],
    waitingForImages: !0,
    waitingForViewTransition: !1,
    // We use a noop function when we begin suspending because if possible we want the
    // waitfor step to finish synchronously. If it doesn't we'll return a function to
    // provide the actual unsuspend function and that will get completed when the count
    // hits zero or it will get cancelled if the root starts new work.
    unsuspend: noop
  };
}
function estimateImageBytes(instance) {
  let width = instance.width || 100, height = instance.height || 100, pixelRatio = typeof devicePixelRatio == "number" ? devicePixelRatio : 1;
  return width * height * pixelRatio * 0.25;
}
function suspendInstance(state, instance, type, props) {
  if (!(!!1 && !!0) && // $FlowFixMe[prop-missing]
  typeof instance.decode == "function") {
    state.imgCount++, instance.complete || (state.imgBytes += estimateImageBytes(instance), state.suspenseyImages.push(instance));
    let ping = onUnsuspendImg.bind(state);
    instance.decode().then(ping, ping);
  }
}
function suspendResource(state, hoistableRoot, resource, props) {
  if (resource.type === "stylesheet") {
    if (typeof props.media == "string" && matchMedia(props.media).matches === !1)
      return;
    if ((resource.state.loading & Inserted) === NotLoaded) {
      if (resource.instance === null) {
        let key = getStyleKey(props.href), instance = hoistableRoot.querySelector(
          getStylesheetSelectorFromKey(key)
        );
        if (instance) {
          let maybeLoadingState = instance._p;
          if (maybeLoadingState !== null && typeof maybeLoadingState == "object" && // $FlowFixMe[method-unbinding]
          typeof maybeLoadingState.then == "function") {
            let loadingState = maybeLoadingState;
            state.count++;
            let ping = onUnsuspend.bind(state);
            loadingState.then(ping, ping);
          }
          resource.state.loading |= Inserted, resource.instance = instance, markNodeAsHoistable(instance);
          return;
        }
        let ownerDocument = getDocumentFromRoot(hoistableRoot), stylesheetProps = stylesheetPropsFromRawProps(props), preloadProps = preloadPropsMap.get(key);
        preloadProps && adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps), instance = ownerDocument.createElement("link"), markNodeAsHoistable(instance);
        let linkInstance = instance;
        linkInstance._p = new Promise((resolve, reject) => {
          linkInstance.onload = resolve, linkInstance.onerror = reject;
        }), setInitialProperties(instance, "link", stylesheetProps), resource.instance = instance;
      }
      state.stylesheets === null && (state.stylesheets = /* @__PURE__ */ new Map()), state.stylesheets.set(resource, hoistableRoot);
      let preloadEl = resource.state.preload;
      if (preloadEl && (resource.state.loading & Settled) === NotLoaded) {
        state.count++;
        let ping = onUnsuspend.bind(state);
        preloadEl.addEventListener("load", ping), preloadEl.addEventListener("error", ping);
      }
    }
  }
}
function suspendOnActiveViewTransition(state, rootContainer) {
  let activeViewTransition = (rootContainer.nodeType === 9 ? rootContainer : rootContainer.ownerDocument).__reactViewTransition;
  if (activeViewTransition == null)
    return;
  state.count++, state.waitingForViewTransition = !0;
  let ping = onUnsuspend.bind(state);
  activeViewTransition.finished.then(ping, ping);
}
var SUSPENSEY_STYLESHEET_TIMEOUT = 6e4, SUSPENSEY_IMAGE_TIMEOUT = 800, SUSPENSEY_IMAGE_TIME_ESTIMATE = 500, estimatedBytesWithinLimit = 0;
function waitForCommitToBeReady(state, timeoutOffset) {
  return state.stylesheets && state.count === 0 && insertSuspendedStylesheets(state, state.stylesheets), state.count > 0 || state.imgCount > 0 ? (commit) => {
    let stylesheetTimer = setTimeout(() => {
      if (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend) {
        let unsuspend = state.unsuspend;
        state.unsuspend = null, unsuspend();
      }
    }, SUSPENSEY_STYLESHEET_TIMEOUT + timeoutOffset);
    state.imgBytes > 0 && estimatedBytesWithinLimit === 0 && (estimatedBytesWithinLimit = estimateBandwidth() * 125 * SUSPENSEY_IMAGE_TIME_ESTIMATE);
    let imgTimeout = state.imgBytes > estimatedBytesWithinLimit ? 50 : SUSPENSEY_IMAGE_TIMEOUT, imgTimer = setTimeout(() => {
      if (state.waitingForImages = !1, state.count === 0 && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
        let unsuspend = state.unsuspend;
        state.unsuspend = null, unsuspend();
      }
    }, imgTimeout + timeoutOffset);
    return state.unsuspend = commit, () => {
      state.unsuspend = null, clearTimeout(stylesheetTimer), clearTimeout(imgTimer);
    };
  } : null;
}
function getSuspendedCommitReason(state, rootContainer) {
  return state.waitingForViewTransition ? "Waiting for the previous Animation" : state.count > 0 ? state.imgCount > 0 ? "Suspended on CSS and Images" : "Suspended on CSS" : state.imgCount === 1 ? "Suspended on an Image" : state.imgCount > 0 ? "Suspended on Images" : null;
}
function checkIfFullyUnsuspended(state) {
  if (state.count === 0 && (state.imgCount === 0 || !state.waitingForImages)) {
    if (state.stylesheets)
      insertSuspendedStylesheets(state, state.stylesheets);
    else if (state.unsuspend) {
      let unsuspend = state.unsuspend;
      state.unsuspend = null, unsuspend();
    }
  }
}
function onUnsuspend() {
  this.count--, checkIfFullyUnsuspended(this);
}
function onUnsuspendImg() {
  this.imgCount--, checkIfFullyUnsuspended(this);
}
var LAST_PRECEDENCE = null, precedencesByRoot = null;
function insertSuspendedStylesheets(state, resources) {
  state.stylesheets = null, state.unsuspend !== null && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
}
function insertStylesheetIntoRoot(root2, resource, map) {
  if (resource.state.loading & Inserted)
    return;
  let last, precedences = precedencesByRoot.get(root2);
  if (precedences)
    last = precedences.get(LAST_PRECEDENCE);
  else {
    precedences = /* @__PURE__ */ new Map(), precedencesByRoot.set(root2, precedences);
    let nodes = root2.querySelectorAll(
      "link[data-precedence],style[data-precedence]"
    );
    for (let i = 0; i < nodes.length; i++) {
      let node = nodes[i];
      (node.nodeName === "LINK" || // We omit style tags with media="not all" because they are not in the right position
      // and will be hoisted by the Fizz runtime imminently.
      node.getAttribute("media") !== "not all") && (precedences.set(
        // $FlowFixMe[prop-missing]
        node.dataset.precedence,
        node
      ), last = node);
    }
    last && precedences.set(LAST_PRECEDENCE, last);
  }
  let instance = resource.instance, precedence = instance.getAttribute("data-precedence"), prior = precedences.get(precedence) || last;
  prior === last && precedences.set(LAST_PRECEDENCE, instance), precedences.set(precedence, instance), this.count++;
  let onComplete = onUnsuspend.bind(this);
  if (instance.addEventListener("load", onComplete), instance.addEventListener("error", onComplete), prior)
    prior.parentNode.insertBefore(instance, prior.nextSibling);
  else {
    let parent = root2.nodeType === 9 ? root2.head : root2;
    parent.insertBefore(instance, parent.firstChild);
  }
  resource.state.loading |= Inserted;
}
var NotPendingTransition = NotPending, HostTransitionContext = {
  $$typeof: REACT_CONTEXT_TYPE,
  Provider: null,
  Consumer: null,
  _currentValue: NotPendingTransition,
  _currentValue2: NotPendingTransition,
  _threadCount: 0
};
function resetFormInstance(form) {
  setEnabled(!0), form.reset(), setEnabled(!1);
}

// ../facebook/react/packages/react-client/src/ReactClientConsoleConfigBrowser.js
var bind = Function.prototype.bind;

// ../facebook/react/packages/react-reconciler/src/ReactFiberRoot.js
function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
  if (this.tag = 1, this.containerInfo = containerInfo, this.pendingChildren = null, this.current = null, this.pingCache = null, this.timeoutHandle = noTimeout, this.cancelPendingCommit = null, this.context = null, this.pendingContext = null, this.next = null, this.callbackNode = null, this.callbackPriority = NoLane, this.expirationTimes = createLaneMap(NoTimestamp), this.pendingLanes = NoLanes, this.suspendedLanes = NoLanes, this.pingedLanes = NoLanes, this.warmLanes = NoLanes, this.expiredLanes = NoLanes, !1, this.errorRecoveryDisabledLanes = NoLanes, this.shellSuspendCounter = 0, this.entangledLanes = NoLanes, this.entanglements = createLaneMap(NoLanes), this.hiddenUpdates = createLaneMap(null), this.identifierPrefix = identifierPrefix, this.onUncaughtError = onUncaughtError, this.onCaughtError = onCaughtError, this.onRecoverableError = onRecoverableError, !1, this.pooledCache = null, this.pooledCacheLanes = NoLanes, !1, this.formState = formState, this.transitionTypes = null, !1, this.incompleteTransitions = /* @__PURE__ */ new Map(), !1, !1, !1) {
    this.memoizedUpdaters = /* @__PURE__ */ new Set();
    let pendingUpdatersLaneMap = this.pendingUpdatersLaneMap = [];
    for (let i = 0; i < TotalLanes; i++)
      pendingUpdatersLaneMap.push(/* @__PURE__ */ new Set());
  }
}
function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, transitionCallbacks) {
  let root2 = new FiberRootNode(
    containerInfo,
    tag,
    hydrate,
    identifierPrefix,
    onUncaughtError,
    onCaughtError,
    onRecoverableError,
    onDefaultTransitionIndicator,
    formState
  );
  !1, !1;
  let uninitializedFiber = createHostRootFiber(tag, isStrictMode);
  root2.current = uninitializedFiber, uninitializedFiber.stateNode = root2;
  let initialCache = createCache();
  retainCache(initialCache), root2.pooledCache = initialCache, retainCache(initialCache);
  let initialState = {
    element: initialChildren,
    isDehydrated: hydrate,
    cache: initialCache
  };
  return uninitializedFiber.memoizedState = initialState, initializeUpdateQueue(uninitializedFiber), root2;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberReconciler.js
function getContextForSubtree(parentComponent) {
  if (!parentComponent)
    return emptyContextObject;
  let fiber = get(parentComponent), parentContext = findCurrentUnmaskedContext(fiber);
  if (fiber.tag === 1) {
    let Component = fiber.type;
    if (isContextProvider(Component))
      return processChildContext(fiber, Component, parentContext);
  }
  return parentContext;
}
function findHostInstance(component) {
  let fiber = get(component);
  if (fiber === void 0) {
    if (typeof component.render == "function")
      throw new Error("Unable to find node on an unmounted component.");
    {
      let keys = Object.keys(component).join(",");
      throw new Error(
        `Argument appears to not be a ReactComponent. Keys: ${keys}`
      );
    }
  }
  let hostFiber = findCurrentHostFiber(fiber);
  return hostFiber === null ? null : hostFiber.stateNode;
}
function createContainer(containerInfo, tag, hydrationCallbacks, isStrictMode, concurrentUpdatesByDefaultOverride, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, transitionCallbacks) {
  let root2 = createFiberRoot(
    containerInfo,
    tag,
    !1,
    null,
    hydrationCallbacks,
    isStrictMode,
    identifierPrefix,
    null,
    onUncaughtError,
    onCaughtError,
    onRecoverableError,
    onDefaultTransitionIndicator,
    transitionCallbacks
  );
  return registerDefaultIndicator(onDefaultTransitionIndicator), root2;
}
function createHydrationContainer(initialChildren, callback, containerInfo, tag, hydrationCallbacks, isStrictMode, concurrentUpdatesByDefaultOverride, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, transitionCallbacks, formState) {
  let root2 = createFiberRoot(
    containerInfo,
    tag,
    !0,
    initialChildren,
    hydrationCallbacks,
    isStrictMode,
    identifierPrefix,
    formState,
    onUncaughtError,
    onCaughtError,
    onRecoverableError,
    onDefaultTransitionIndicator,
    transitionCallbacks
  );
  registerDefaultIndicator(onDefaultTransitionIndicator), root2.context = getContextForSubtree(null);
  let current3 = root2.current, lane = requestUpdateLane(current3);
  lane = getBumpedLaneForHydrationByLane(lane);
  let update = createUpdate(lane);
  return update.callback = callback ?? null, enqueueUpdate2(current3, update, lane), startUpdateTimerByLane(lane, "hydrateRoot()", null), scheduleInitialHydrationOnRoot(root2, lane), root2;
}
function updateContainer(element, container, parentComponent, callback) {
  let current3 = container.current, lane = requestUpdateLane(current3);
  return updateContainerImpl(
    current3,
    lane,
    element,
    container,
    parentComponent,
    callback
  ), lane;
}
function updateContainerSync2(element, container, parentComponent, callback) {
  !!0 && container.tag === 0 && flushPendingEffects2();
  let current3 = container.current;
  return updateContainerImpl(
    current3,
    SyncLane,
    element,
    container,
    parentComponent,
    callback
  ), SyncLane;
}
function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
  !1;
  let context = getContextForSubtree(parentComponent);
  container.context === null ? container.context = context : container.pendingContext = context;
  let update = createUpdate(lane);
  update.payload = { element }, callback = callback === void 0 ? null : callback, callback !== null && (update.callback = callback);
  let root2 = enqueueUpdate2(rootFiber, update, lane);
  root2 !== null && (startUpdateTimerByLane(lane, "root.render()", null), scheduleUpdateOnFiber2(root2, rootFiber, lane), entangleTransitions(root2, rootFiber, lane));
}
function attemptSynchronousHydration(fiber) {
  switch (fiber.tag) {
    case 3: {
      let root2 = fiber.stateNode;
      if (isRootDehydrated(root2)) {
        let lanes = getHighestPriorityPendingLanes(root2);
        flushRoot(root2, lanes);
      }
      break;
    }
    case 31:
    case 13: {
      let root2 = enqueueConcurrentRenderForLane(fiber, SyncLane);
      root2 !== null && scheduleUpdateOnFiber2(root2, fiber, SyncLane), flushSyncWork(), markRetryLaneIfNotHydrated(fiber, SyncLane);
      break;
    }
  }
}
function markRetryLaneImpl(fiber, retryLane) {
  let suspenseState = fiber.memoizedState;
  suspenseState !== null && suspenseState.dehydrated !== null && (suspenseState.retryLane = higherPriorityLane(
    suspenseState.retryLane,
    retryLane
  ));
}
function markRetryLaneIfNotHydrated(fiber, retryLane) {
  markRetryLaneImpl(fiber, retryLane);
  let alternate = fiber.alternate;
  alternate && markRetryLaneImpl(alternate, retryLane);
}
function attemptContinuousHydration(fiber) {
  if (fiber.tag !== 13 && fiber.tag !== 31)
    return;
  let lane = SelectiveHydrationLane, root2 = enqueueConcurrentRenderForLane(fiber, lane);
  root2 !== null && scheduleUpdateOnFiber2(root2, fiber, lane), markRetryLaneIfNotHydrated(fiber, lane);
}
function attemptHydrationAtCurrentPriority(fiber) {
  if (fiber.tag !== 13 && fiber.tag !== 31)
    return;
  let lane = requestUpdateLane(fiber);
  lane = getBumpedLaneForHydrationByLane(lane);
  let root2 = enqueueConcurrentRenderForLane(fiber, lane);
  root2 !== null && scheduleUpdateOnFiber2(root2, fiber, lane), markRetryLaneIfNotHydrated(fiber, lane);
}
function getLaneLabelMap() {
  if (!1) {
    let map = /* @__PURE__ */ new Map(), lane = 1;
    for (let index2 = 0; index2 < TotalLanes; index2++) {
      let label = getLabelForLane(lane);
      map.set(lane, label), lane *= 2;
    }
    return map;
  } else
    return null;
}
function injectIntoDevTools() {
  let internals = {
    bundleType: 0,
    // Might add PROFILE later.
    version: ReactVersion_default,
    rendererPackageName,
    currentDispatcherRef: ReactSharedInternalsClient_default,
    // Enables DevTools to detect reconciler version rather than renderer version
    // which may not match for third party renderers.
    reconcilerVersion: ReactVersion_default
  };
  return extraDevToolsConfig !== null && (internals.rendererConfig = extraDevToolsConfig), !1, injectInternals(internals);
}

// ../facebook/react/packages/react-dom-bindings/src/events/ReactDOMEventListener.js
var _enabled = !0;
function setEnabled(enabled) {
  _enabled = !!enabled;
}
function isEnabled() {
  return _enabled;
}
function createEventListenerWrapperWithPriority(targetContainer, domEventName, eventSystemFlags) {
  let eventPriority = getEventPriority(domEventName), listenerWrapper;
  switch (eventPriority) {
    case DiscreteEventPriority:
      listenerWrapper = dispatchDiscreteEvent;
      break;
    case ContinuousEventPriority:
      listenerWrapper = dispatchContinuousEvent;
      break;
    case DefaultEventPriority:
    default:
      listenerWrapper = dispatchEvent;
      break;
  }
  return listenerWrapper.bind(
    null,
    domEventName,
    eventSystemFlags,
    targetContainer
  );
}
function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
  let prevTransition = ReactSharedInternalsClient_default.T;
  ReactSharedInternalsClient_default.T = null;
  let previousPriority = getCurrentUpdatePriority();
  try {
    setCurrentUpdatePriority(DiscreteEventPriority), dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
  } finally {
    setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
  }
}
function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
  let prevTransition = ReactSharedInternalsClient_default.T;
  ReactSharedInternalsClient_default.T = null;
  let previousPriority = getCurrentUpdatePriority();
  try {
    setCurrentUpdatePriority(ContinuousEventPriority), dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
  } finally {
    setCurrentUpdatePriority(previousPriority), ReactSharedInternalsClient_default.T = prevTransition;
  }
}
function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
  if (!_enabled)
    return;
  let blockedOn = findInstanceBlockingEvent(nativeEvent);
  if (blockedOn === null) {
    dispatchEventForPluginEventSystem(
      domEventName,
      eventSystemFlags,
      nativeEvent,
      return_targetInst,
      targetContainer
    ), clearIfContinuousEvent(domEventName, nativeEvent);
    return;
  }
  if (queueIfContinuousEvent(
    blockedOn,
    domEventName,
    eventSystemFlags,
    targetContainer,
    nativeEvent
  )) {
    nativeEvent.stopPropagation();
    return;
  }
  if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && isDiscreteEventThatRequiresHydration(domEventName)) {
    for (; blockedOn !== null; ) {
      let fiber = getInstanceFromNode(blockedOn);
      fiber !== null && attemptSynchronousHydration(fiber);
      let nextBlockedOn = findInstanceBlockingEvent(nativeEvent);
      if (nextBlockedOn === null && dispatchEventForPluginEventSystem(
        domEventName,
        eventSystemFlags,
        nativeEvent,
        return_targetInst,
        targetContainer
      ), nextBlockedOn === blockedOn)
        break;
      blockedOn = nextBlockedOn;
    }
    blockedOn !== null && nativeEvent.stopPropagation();
    return;
  }
  dispatchEventForPluginEventSystem(
    domEventName,
    eventSystemFlags,
    nativeEvent,
    null,
    targetContainer
  );
}
function findInstanceBlockingEvent(nativeEvent) {
  let nativeEventTarget = getEventTarget_default(nativeEvent);
  return findInstanceBlockingTarget(nativeEventTarget);
}
var return_targetInst = null;
function findInstanceBlockingTarget(targetNode) {
  return_targetInst = null;
  let targetInst = getClosestInstanceFromNode(targetNode);
  if (targetInst !== null) {
    let nearestMounted = getNearestMountedFiber(targetInst);
    if (nearestMounted === null)
      targetInst = null;
    else {
      let tag = nearestMounted.tag;
      if (tag === 13) {
        let instance = getSuspenseInstanceFromFiber(nearestMounted);
        if (instance !== null)
          return instance;
        targetInst = null;
      } else if (tag === 31) {
        let instance = getActivityInstanceFromFiber(nearestMounted);
        if (instance !== null)
          return instance;
        targetInst = null;
      } else if (tag === 3) {
        let root2 = nearestMounted.stateNode;
        if (isRootDehydrated(root2))
          return getContainerFromFiber(nearestMounted);
        targetInst = null;
      } else nearestMounted !== targetInst && (targetInst = null);
    }
  }
  return return_targetInst = targetInst, null;
}
function getEventPriority(domEventName) {
  switch (domEventName) {
    // Used by SimpleEventPlugin:
    case "beforetoggle":
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "seeked":
    case "submit":
    case "toggle":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    // Used by polyfills: (fall through)
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    // Only enableCreateEventHandleAPI: (fall through)
    case "beforeblur":
    case "afterblur":
    // Not used by React but could be by user code: (fall through)
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "fullscreenerror":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return DiscreteEventPriority;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "resize":
    case "scroll":
    case "touchmove":
    case "wheel":
    // Not used by React but could be by user code: (fall through)
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return ContinuousEventPriority;
    case "message":
      switch (getCurrentPriorityLevel()) {
        case ImmediatePriority:
          return DiscreteEventPriority;
        case UserBlockingPriority:
          return ContinuousEventPriority;
        case NormalPriority2:
        case LowPriority:
          return DefaultEventPriority;
        case IdlePriority:
          return IdleEventPriority;
        default:
          return DefaultEventPriority;
      }
    default:
      return DefaultEventPriority;
  }
}

// ../facebook/react/packages/react-dom-bindings/src/events/ReactDOMEventReplaying.js
var hasScheduledReplayAttempt = !1, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers = /* @__PURE__ */ new Map(), queuedPointerCaptures = /* @__PURE__ */ new Map(), queuedChangeEventTargets = [], queuedExplicitHydrationTargets = [], discreteReplayableEvents = [
  "mousedown",
  "mouseup",
  "touchcancel",
  "touchend",
  "touchstart",
  "auxclick",
  "dblclick",
  "pointercancel",
  "pointerdown",
  "pointerup",
  "dragend",
  "dragstart",
  "drop",
  "compositionend",
  "compositionstart",
  "keydown",
  "keypress",
  "keyup",
  "input",
  "textInput",
  // Intentionally camelCase
  "copy",
  "cut",
  "paste",
  "click",
  "change",
  "contextmenu",
  "reset"
  // 'submit', // stopPropagation blocks the replay mechanism
];
function isDiscreteEventThatRequiresHydration(eventType) {
  return discreteReplayableEvents.indexOf(eventType) > -1;
}
function createQueuedReplayableEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
  return {
    blockedOn,
    domEventName,
    eventSystemFlags,
    nativeEvent,
    targetContainers: [targetContainer]
  };
}
function clearIfContinuousEvent(domEventName, nativeEvent) {
  switch (domEventName) {
    case "focusin":
    case "focusout":
      queuedFocus = null;
      break;
    case "dragenter":
    case "dragleave":
      queuedDrag = null;
      break;
    case "mouseover":
    case "mouseout":
      queuedMouse = null;
      break;
    case "pointerover":
    case "pointerout": {
      let pointerId = nativeEvent.pointerId;
      queuedPointers.delete(pointerId);
      break;
    }
    case "gotpointercapture":
    case "lostpointercapture": {
      let pointerId = nativeEvent.pointerId;
      queuedPointerCaptures.delete(pointerId);
      break;
    }
  }
}
function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
  if (existingQueuedEvent === null || existingQueuedEvent.nativeEvent !== nativeEvent) {
    let queuedEvent = createQueuedReplayableEvent(
      blockedOn,
      domEventName,
      eventSystemFlags,
      targetContainer,
      nativeEvent
    );
    if (blockedOn !== null) {
      let fiber = getInstanceFromNode(blockedOn);
      fiber !== null && attemptContinuousHydration(fiber);
    }
    return queuedEvent;
  }
  existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
  let targetContainers = existingQueuedEvent.targetContainers;
  return (
    // $FlowFixMe[invalid-compare]
    targetContainer !== null && targetContainers.indexOf(targetContainer) === -1 && targetContainers.push(targetContainer), existingQueuedEvent
  );
}
function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
  switch (domEventName) {
    case "focusin":
      return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(
        queuedFocus,
        blockedOn,
        domEventName,
        eventSystemFlags,
        targetContainer,
        nativeEvent
      ), !0;
    case "dragenter":
      return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(
        queuedDrag,
        blockedOn,
        domEventName,
        eventSystemFlags,
        targetContainer,
        nativeEvent
      ), !0;
    case "mouseover":
      return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(
        queuedMouse,
        blockedOn,
        domEventName,
        eventSystemFlags,
        targetContainer,
        nativeEvent
      ), !0;
    case "pointerover": {
      let pointerEvent = nativeEvent, pointerId = pointerEvent.pointerId;
      return queuedPointers.set(
        pointerId,
        accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedPointers.get(pointerId) || null,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          pointerEvent
        )
      ), !0;
    }
    case "gotpointercapture": {
      let pointerEvent = nativeEvent, pointerId = pointerEvent.pointerId;
      return queuedPointerCaptures.set(
        pointerId,
        accumulateOrCreateContinuousQueuedReplayableEvent(
          queuedPointerCaptures.get(pointerId) || null,
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          pointerEvent
        )
      ), !0;
    }
  }
  return !1;
}
function attemptExplicitHydrationTarget(queuedTarget) {
  let targetInst = getClosestInstanceFromNode(queuedTarget.target);
  if (targetInst !== null) {
    let nearestMounted = getNearestMountedFiber(targetInst);
    if (nearestMounted !== null) {
      let tag = nearestMounted.tag;
      if (tag === 13) {
        let instance = getSuspenseInstanceFromFiber(nearestMounted);
        if (instance !== null) {
          queuedTarget.blockedOn = instance, runWithPriority(queuedTarget.priority, () => {
            attemptHydrationAtCurrentPriority(nearestMounted);
          });
          return;
        }
      } else if (tag === 31) {
        let instance = getActivityInstanceFromFiber(nearestMounted);
        if (instance !== null) {
          queuedTarget.blockedOn = instance, runWithPriority(queuedTarget.priority, () => {
            attemptHydrationAtCurrentPriority(nearestMounted);
          });
          return;
        }
      } else if (tag === 3) {
        let root2 = nearestMounted.stateNode;
        if (isRootDehydrated(root2)) {
          queuedTarget.blockedOn = getContainerFromFiber(nearestMounted);
          return;
        }
      }
    }
  }
  queuedTarget.blockedOn = null;
}
function queueExplicitHydrationTarget(target) {
  let updatePriority = resolveUpdatePriority(), queuedTarget = {
    blockedOn: null,
    target,
    priority: updatePriority
  }, i = 0;
  for (; i < queuedExplicitHydrationTargets.length && isHigherEventPriority(
    updatePriority,
    queuedExplicitHydrationTargets[i].priority
  ); i++)
    ;
  queuedExplicitHydrationTargets.splice(i, 0, queuedTarget), i === 0 && attemptExplicitHydrationTarget(queuedTarget);
}
function attemptReplayContinuousQueuedEvent(queuedEvent) {
  if (queuedEvent.blockedOn !== null)
    return !1;
  let targetContainers = queuedEvent.targetContainers;
  for (; targetContainers.length > 0; ) {
    let nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
    if (nextBlockedOn === null) {
      let nativeEvent = queuedEvent.nativeEvent, nativeEventClone = new nativeEvent.constructor(
        nativeEvent.type,
        nativeEvent
      );
      setReplayingEvent(nativeEventClone), nativeEvent.target.dispatchEvent(nativeEventClone), resetReplayingEvent();
    } else {
      let fiber = getInstanceFromNode(nextBlockedOn);
      return fiber !== null && attemptContinuousHydration(fiber), queuedEvent.blockedOn = nextBlockedOn, !1;
    }
    targetContainers.shift();
  }
  return !0;
}
function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
  attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
}
function replayChangeEvent(target) {
  let element = target;
  if (element.nodeName === "INPUT")
    if (element.type === "checkbox" || element.type === "radio") {
      let EventCtr = typeof PointerEvent == "function" ? PointerEvent : Event;
      target.dispatchEvent(new EventCtr("click", { bubbles: !0 })), target.dispatchEvent(new Event("input", { bubbles: !0 }));
    } else
      typeof InputEvent == "function" && target.dispatchEvent(new InputEvent("input", { bubbles: !0 }));
  else element.nodeName === "TEXTAREA" && typeof InputEvent == "function" && target.dispatchEvent(new InputEvent("input", { bubbles: !0 }));
  target.dispatchEvent(new Event("change", { bubbles: !0 }));
}
function replayUnblockedEvents() {
  if (hasScheduledReplayAttempt = !1, queuedFocus !== null && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null), queuedDrag !== null && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null), queuedMouse !== null && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null), queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap), queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap), !1) {
    for (let i = 0; i < queuedChangeEventTargets.length; i++)
      replayChangeEvent(queuedChangeEventTargets[i]);
    queuedChangeEventTargets.length = 0;
  }
}
function flushEventReplaying() {
  hasScheduledReplayAttempt && replayUnblockedEvents();
}
function queueChangeEvent(target) {
  !1;
}
function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
  queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = !0, unstable_scheduleCallback(3, replayUnblockedEvents)));
}
var lastScheduledReplayQueue = null;
function replayUnblockedFormActions(formReplayingQueue) {
  lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
  for (let i = 0; i < formReplayingQueue.length; i += 3) {
    let form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
    if (typeof submitterOrAction != "function") {
      if (findInstanceBlockingTarget(submitterOrAction || form) === null)
        continue;
      break;
    }
    let formInst = getInstanceFromNode(form);
    if (formInst !== null) {
      formReplayingQueue.splice(i, 3), i -= 3, dispatchReplayedFormAction(formInst, form, submitterOrAction, formData);
      continue;
    }
  }
}
function scheduleReplayQueueIfNeeded(formReplayingQueue) {
  lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, unstable_scheduleCallback(
    3,
    () => replayUnblockedFormActions(formReplayingQueue)
  ));
}
function retryIfBlockedOn(unblocked) {
  queuedFocus !== null && scheduleCallbackIfUnblocked(queuedFocus, unblocked), queuedDrag !== null && scheduleCallbackIfUnblocked(queuedDrag, unblocked), queuedMouse !== null && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
  let unblock = (queuedEvent) => scheduleCallbackIfUnblocked(queuedEvent, unblocked);
  queuedPointers.forEach(unblock), queuedPointerCaptures.forEach(unblock);
  for (let i = 0; i < queuedExplicitHydrationTargets.length; i++) {
    let queuedTarget = queuedExplicitHydrationTargets[i];
    queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
  }
  for (; queuedExplicitHydrationTargets.length > 0; ) {
    let nextExplicitTarget = queuedExplicitHydrationTargets[0];
    if (nextExplicitTarget.blockedOn !== null)
      break;
    attemptExplicitHydrationTarget(nextExplicitTarget), nextExplicitTarget.blockedOn === null && queuedExplicitHydrationTargets.shift();
  }
  let formReplayingQueue = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
  if (formReplayingQueue != null)
    for (let i = 0; i < formReplayingQueue.length; i += 3) {
      let form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formProps = getFiberCurrentPropsFromNode(form);
      if (typeof submitterOrAction == "function") {
        formProps || scheduleReplayQueueIfNeeded(formReplayingQueue);
        continue;
      }
      let target = form;
      if (formProps) {
        let action = null, submitter = submitterOrAction;
        if (submitter && submitter.hasAttribute("formAction")) {
          target = submitter;
          let submitterProps = getFiberCurrentPropsFromNode(submitter);
          if (submitterProps)
            action = submitterProps.formAction;
          else if (findInstanceBlockingTarget(target) !== null)
            continue;
        } else
          action = formProps.action;
        typeof action == "function" ? formReplayingQueue[i + 1] = action : (formReplayingQueue.splice(i, 3), i -= 3), scheduleReplayQueueIfNeeded(formReplayingQueue);
        continue;
      }
    }
}

// ../facebook/react/packages/react-dom/src/client/ReactDOMDefaultTransitionIndicator.js
function defaultOnDefaultTransitionIndicator() {
  if (typeof navigation != "object")
    return;
  let isCancelled = !1, pendingResolve = null;
  function handleNavigate(event) {
    event.canIntercept && event.info === "react-transition" && event.intercept({
      handler() {
        return new Promise((resolve) => pendingResolve = resolve);
      },
      focusReset: "manual",
      scroll: "manual"
    });
  }
  function handleNavigateComplete() {
    pendingResolve !== null && (pendingResolve(), pendingResolve = null), isCancelled || setTimeout(startFakeNavigation, 20);
  }
  navigation.addEventListener("navigate", handleNavigate), navigation.addEventListener("navigatesuccess", handleNavigateComplete), navigation.addEventListener("navigateerror", handleNavigateComplete);
  function startFakeNavigation() {
    if (isCancelled || navigation.transition)
      return;
    let currentEntry = navigation.currentEntry;
    currentEntry && currentEntry.url != null && navigation.navigate(currentEntry.url, {
      state: currentEntry.getState(),
      info: "react-transition",
      // indicator to routers to ignore this navigation
      history: "replace"
    });
  }
  return setTimeout(startFakeNavigation, 100), function() {
    isCancelled = !0, navigation.removeEventListener("navigate", handleNavigate), navigation.removeEventListener("navigatesuccess", handleNavigateComplete), navigation.removeEventListener("navigateerror", handleNavigateComplete), pendingResolve !== null && (pendingResolve(), pendingResolve = null);
  };
}

// ../facebook/react/packages/react-dom/src/client/ReactDOMRoot.js
function ReactDOMRoot(internalRoot) {
  this._internalRoot = internalRoot;
}
ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = // $FlowFixMe[missing-this-annot]
function(children) {
  let root2 = this._internalRoot;
  if (root2 === null)
    throw new Error("Cannot update an unmounted root.");
  updateContainer(children, root2, null, null);
};
ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = // $FlowFixMe[missing-this-annot]
function() {
  let root2 = this._internalRoot;
  if (root2 !== null) {
    this._internalRoot = null;
    let container = root2.containerInfo;
    updateContainerSync2(null, root2, null, null), flushSyncWork(), unmarkContainerAsRoot(container);
  }
};
function createRoot(container, options) {
  if (!isValidContainer(container))
    throw new Error("Target container is not a DOM element.");
  let concurrentUpdatesByDefaultOverride = !1, isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, onDefaultTransitionIndicator = defaultOnDefaultTransitionIndicator, transitionCallbacks = null;
  options != null && (options.unstable_strictMode === !0 && (isStrictMode = !0), options.identifierPrefix !== void 0 && (identifierPrefix = options.identifierPrefix), options.onUncaughtError !== void 0 && (onUncaughtError = options.onUncaughtError), options.onCaughtError !== void 0 && (onCaughtError = options.onCaughtError), options.onRecoverableError !== void 0 && (onRecoverableError = options.onRecoverableError), !1, options.unstable_transitionCallbacks !== void 0 && (transitionCallbacks = options.unstable_transitionCallbacks));
  let root2 = createContainer(
    container,
    1,
    null,
    isStrictMode,
    concurrentUpdatesByDefaultOverride,
    identifierPrefix,
    onUncaughtError,
    onCaughtError,
    onRecoverableError,
    onDefaultTransitionIndicator,
    transitionCallbacks
  );
  markContainerAsRoot(root2.current, container);
  let rootContainerElement = !!0 && container.nodeType === 8 ? container.parentNode : container;
  return listenToAllSupportedEvents(rootContainerElement), new ReactDOMRoot(root2);
}
function ReactDOMHydrationRoot(internalRoot) {
  this._internalRoot = internalRoot;
}
function scheduleHydration(target) {
  target && queueExplicitHydrationTarget(target);
}
ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = scheduleHydration;
function hydrateRoot(container, initialChildren, options) {
  if (!isValidContainer(container))
    throw new Error("Target container is not a DOM element.");
  let hydrationCallbacks = options ?? null, concurrentUpdatesByDefaultOverride = !1, isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, onDefaultTransitionIndicator = defaultOnDefaultTransitionIndicator, transitionCallbacks = null, formState = null;
  options != null && (options.unstable_strictMode === !0 && (isStrictMode = !0), options.identifierPrefix !== void 0 && (identifierPrefix = options.identifierPrefix), options.onUncaughtError !== void 0 && (onUncaughtError = options.onUncaughtError), options.onCaughtError !== void 0 && (onCaughtError = options.onCaughtError), options.onRecoverableError !== void 0 && (onRecoverableError = options.onRecoverableError), !1, options.unstable_transitionCallbacks !== void 0 && (transitionCallbacks = options.unstable_transitionCallbacks), options.formState !== void 0 && (formState = options.formState));
  let root2 = createHydrationContainer(
    initialChildren,
    null,
    container,
    1,
    hydrationCallbacks,
    isStrictMode,
    concurrentUpdatesByDefaultOverride,
    identifierPrefix,
    onUncaughtError,
    onCaughtError,
    onRecoverableError,
    onDefaultTransitionIndicator,
    transitionCallbacks,
    formState
  );
  return markContainerAsRoot(root2.current, container), listenToAllSupportedEvents(container), new ReactDOMHydrationRoot(root2);
}

// ../facebook/react/packages/react-dom/src/shared/ensureCorrectIsomorphicReactVersion.js
function ensureCorrectIsomorphicReactVersion() {
  let isomorphicReactPackageVersion = ReactVersion_default;
  if (isomorphicReactPackageVersion !== ReactVersion_default)
    throw new Error(
      `Incompatible React versions: The "react" and "react-dom" packages must have the exact same version. Instead got:
  - react:      ${isomorphicReactPackageVersion}
  - react-dom:  ${ReactVersion_default}
Learn more: https://react.dev/warnings/version-mismatch`
    );
}

// ../facebook/react/packages/react-dom/src/client/ReactDOMClient.js
ensureCorrectIsomorphicReactVersion();
function findDOMNode(componentOrElement) {
  return findHostInstance(componentOrElement);
}
ReactDOMSharedInternals_default.findDOMNode = findDOMNode;
var foundDevTools = injectIntoDevTools();
export {
  createRoot,
  hydrateRoot,
  ReactVersion_default as version
};
