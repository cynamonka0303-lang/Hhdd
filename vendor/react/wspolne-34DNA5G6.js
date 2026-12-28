/* React 19.3.1, github.com/facebook/react, licencja MIT (plik LICENSE obok). Złożone z kodu źródłowego skryptem zloz.mjs */
import {
  noop
} from "./wspolne-IAOYXTCO.js";
import {
  REACT_OPTIMISTIC_KEY,
  REACT_PORTAL_TYPE,
  ReactSharedInternalsClient_default,
  __export
} from "./wspolne-K4VFGEN4.js";

// ../facebook/react/packages/react-dom/src/ReactDOMSharedInternals.js
var NoEventPriority = 0;
function requestFormReset(element) {
  throw new Error(
    "Invalid form element. requestFormReset must be passed a form that was rendered by React."
  );
}
var DefaultDispatcher = {
  f: noop,
  r: requestFormReset,
  D: noop,
  C: noop,
  L: noop,
  m: noop,
  X: noop,
  S: noop,
  M: noop
}, Internals = {
  d: DefaultDispatcher,
  p: NoEventPriority,
  findDOMNode: null
}, ReactDOMSharedInternals_default = Internals;

// ../facebook/react/packages/react-dom-bindings/src/shared/ReactDOMFormActions.js
var sharedNotPendingObject = {
  pending: !1,
  data: null,
  method: null,
  action: null
}, NotPending = sharedNotPendingObject;
function resolveDispatcher() {
  return ReactSharedInternalsClient_default.H;
}
function useFormStatus() {
  return resolveDispatcher().useHostTransitionStatus();
}
function useFormState(action, initialState, permalink) {
  return resolveDispatcher().useFormState(action, initialState, permalink);
}
function requestFormReset2(form) {
  ReactDOMSharedInternals_default.d.r(
    /* requestFormReset */
    form
  );
}

// ../facebook/react/packages/react-dom-bindings/src/client/ReactDOMContainer.js
function isValidContainer(node) {
  return !!(node && (node.nodeType === 1 || node.nodeType === 9 || node.nodeType === 11 || !!0 && node.nodeType === 8 && node.nodeValue === " react-mount-point-unstable "));
}

// ../facebook/react/packages/react-reconciler/src/ReactPortal.js
function createPortal(children, containerInfo, implementation, key = null) {
  let resolvedKey;
  return key == null ? resolvedKey = null : key === REACT_OPTIMISTIC_KEY ? resolvedKey = REACT_OPTIMISTIC_KEY : resolvedKey = "" + key, {
    // This tag allow us to uniquely identify this as a React Portal
    $$typeof: REACT_PORTAL_TYPE,
    key: resolvedKey,
    children,
    containerInfo,
    implementation
  };
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberFlags.js
var NoFlags = (
  /*                      */
  0
), PerformedWork = (
  /*                */
  1
), Placement = (
  /*                    */
  2
), DidCapture = (
  /*                   */
  128
), Hydrating = (
  /*                    */
  4096
), Update = (
  /*                       */
  4
), Cloned = (
  /*                       */
  8
), ChildDeletion = (
  /*                */
  16
), ContentReset = (
  /*                 */
  32
), Callback = (
  /*                     */
  64
), ForceClientRender = (
  /*            */
  256
), Ref = (
  /*                          */
  512
), Snapshot = (
  /*                     */
  1024
), Passive = (
  /*                      */
  2048
), Visibility = (
  /*                   */
  8192
), StoreConsistency = (
  /*             */
  16384
), Hydrate = Callback, ScheduleRetry = StoreConsistency, ShouldSuspendCommit = Visibility, ViewTransitionNamedMount = ShouldSuspendCommit, DidDefer = ContentReset, FormReset = Snapshot, AffectedParentLayout = ContentReset, LifecycleEffectMask = Passive | Update | Callback | Ref | Snapshot | StoreConsistency, HostEffectMask = (
  /*               */
  32767
), Incomplete = (
  /*                   */
  32768
), ShouldCapture = (
  /*                */
  65536
), ForceUpdateForLegacySuspense = (
  /* */
  131072
), DidPropagateContext = (
  /*          */
  262144
), NeedsPropagation = (
  /*             */
  524288
), Forked = (
  /*                       */
  1048576
), SnapshotStatic = (
  /*               */
  2097152
), LayoutStatic = (
  /*                 */
  4194304
), RefStatic = LayoutStatic, PassiveStatic = (
  /*                */
  8388608
), MaySuspendCommit = (
  /*             */
  16777216
), ViewTransitionNamedStatic = (
  /*    */
  SnapshotStatic | MaySuspendCommit
), ViewTransitionStatic = (
  /*         */
  33554432
), ViewTransitionStaticParent = (
  /*   */
  1073741824
), PortalStatic = (
  /*                 */
  67108864
), PlacementDEV = (
  /*                 */
  134217728
);
var BeforeMutationMask = Snapshot | 0, BeforeAndAfterMutationTransitionMask = Snapshot | Update | Placement | ChildDeletion | Visibility | ContentReset, MutationMask = Placement | Update | ChildDeletion | ContentReset | Ref | Hydrating | Visibility | FormReset, LayoutMask = Update | Callback | Ref | Visibility, PassiveMask = Passive | Visibility | ChildDeletion, PassiveTransitionMask = PassiveMask | Update | Placement, StaticMask = LayoutStatic | PassiveStatic | RefStatic | MaySuspendCommit | ViewTransitionStatic | ViewTransitionStaticParent | ViewTransitionNamedStatic | PortalStatic | Forked;

// ../facebook/react/packages/scheduler/index.js
var scheduler_exports = {};
__export(scheduler_exports, {
  unstable_IdlePriority: () => IdlePriority,
  unstable_ImmediatePriority: () => ImmediatePriority,
  unstable_LowPriority: () => LowPriority,
  unstable_NormalPriority: () => NormalPriority,
  unstable_Profiling: () => unstable_Profiling,
  unstable_UserBlockingPriority: () => UserBlockingPriority,
  unstable_cancelCallback: () => unstable_cancelCallback,
  unstable_forceFrameRate: () => forceFrameRate,
  unstable_getCurrentPriorityLevel: () => unstable_getCurrentPriorityLevel,
  unstable_next: () => unstable_next,
  unstable_now: () => getCurrentTime,
  unstable_requestPaint: () => requestPaint,
  unstable_runWithPriority: () => unstable_runWithPriority,
  unstable_scheduleCallback: () => unstable_scheduleCallback,
  unstable_shouldYield: () => shouldYieldToHost,
  unstable_wrapCallback: () => unstable_wrapCallback
});

// ../facebook/react/packages/scheduler/src/SchedulerMinHeap.js
function push(heap, node) {
  let index = heap.length;
  heap.push(node), siftUp(heap, node, index);
}
function peek(heap) {
  return heap.length === 0 ? null : heap[0];
}
function pop(heap) {
  if (heap.length === 0)
    return null;
  let first = heap[0], last = heap.pop();
  return last !== first && (heap[0] = last, siftDown(heap, last, 0)), first;
}
function siftUp(heap, node, i) {
  let index = i;
  for (; index > 0; ) {
    let parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
    if (compare(parent, node) > 0)
      heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
    else
      return;
  }
}
function siftDown(heap, node, i) {
  let index = i, length = heap.length, halfLength = length >>> 1;
  for (; index < halfLength; ) {
    let leftIndex = (index + 1) * 2 - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
    if (compare(left, node) < 0)
      rightIndex < length && compare(right, left) < 0 ? (heap[index] = right, heap[rightIndex] = node, index = rightIndex) : (heap[index] = left, heap[leftIndex] = node, index = leftIndex);
    else if (rightIndex < length && compare(right, node) < 0)
      heap[index] = right, heap[rightIndex] = node, index = rightIndex;
    else
      return;
  }
}
function compare(a, b) {
  let diff = a.sortIndex - b.sortIndex;
  return diff !== 0 ? diff : a.id - b.id;
}

// ../facebook/react/packages/scheduler/src/SchedulerPriorities.js
var ImmediatePriority = 1, UserBlockingPriority = 2, NormalPriority = 3, LowPriority = 4, IdlePriority = 5;

// ../facebook/react/packages/scheduler/src/SchedulerProfiling.js
var runIdCounter = 0, mainThreadIdCounter = 0, INITIAL_EVENT_LOG_SIZE = 131072, MAX_EVENT_LOG_SIZE = 524288, eventLogSize = 0, eventLogBuffer = null, eventLog = null, eventLogIndex = 0, TaskStartEvent = 1, TaskCompleteEvent = 2, TaskErrorEvent = 3, TaskCancelEvent = 4, TaskRunEvent = 5, TaskYieldEvent = 6, SchedulerSuspendEvent = 7, SchedulerResumeEvent = 8;
function logEvent(entries) {
  if (eventLog !== null) {
    let offset = eventLogIndex;
    if (eventLogIndex += entries.length, eventLogIndex + 1 > eventLogSize) {
      if (eventLogSize *= 2, eventLogSize > MAX_EVENT_LOG_SIZE) {
        console.error(
          "Scheduler Profiling: Event log exceeded maximum size. Don't forget to call `stopLoggingProfilingEvents()`."
        ), stopLoggingProfilingEvents();
        return;
      }
      let newEventLog = new Int32Array(eventLogSize * 4);
      newEventLog.set(eventLog), eventLogBuffer = newEventLog.buffer, eventLog = newEventLog;
    }
    eventLog.set(entries, offset);
  }
}
function startLoggingProfilingEvents() {
  eventLogSize = INITIAL_EVENT_LOG_SIZE, eventLogBuffer = new ArrayBuffer(eventLogSize * 4), eventLog = new Int32Array(eventLogBuffer), eventLogIndex = 0;
}
function stopLoggingProfilingEvents() {
  let buffer = eventLogBuffer;
  return eventLogSize = 0, eventLogBuffer = null, eventLog = null, eventLogIndex = 0, buffer;
}
function markTaskStart(task, ms) {
  !1;
}
function markTaskCompleted(task, ms) {
  !1;
}
function markTaskCanceled(task, ms) {
  !1;
}
function markTaskErrored(task, ms) {
  !1;
}
function markTaskRun(task, ms) {
  !1;
}
function markTaskYield(task, ms) {
  !1;
}
function markSchedulerSuspended(ms) {
  !1;
}
function markSchedulerUnsuspended(ms) {
  !1;
}

// ../facebook/react/packages/scheduler/src/forks/Scheduler.js
var getCurrentTime, hasPerformanceNow = (
  // $FlowFixMe[method-unbinding]
  typeof performance == "object" && typeof performance.now == "function"
);
if (hasPerformanceNow) {
  let localPerformance = performance;
  getCurrentTime = () => localPerformance.now();
} else {
  let localDate = Date, initialTime = localDate.now();
  getCurrentTime = () => localDate.now() - initialTime;
}
var maxSigned31BitInt = 1073741823, taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled = !1, needsPaint = !1, localSetTimeout = typeof setTimeout == "function" ? setTimeout : null, localClearTimeout = typeof clearTimeout == "function" ? clearTimeout : null, localSetImmediate = typeof setImmediate < "u" ? setImmediate : null;
function advanceTimers(currentTime) {
  let timer = peek(timerQueue);
  for (; timer !== null; ) {
    if (timer.callback === null)
      pop(timerQueue);
    else if (timer.startTime <= currentTime)
      pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer), !1;
    else
      return;
    timer = peek(timerQueue);
  }
}
function handleTimeout(currentTime) {
  if (isHostTimeoutScheduled = !1, advanceTimers(currentTime), !isHostCallbackScheduled)
    if (peek(taskQueue) !== null)
      isHostCallbackScheduled = !0, requestHostCallback();
    else {
      let firstTimer = peek(timerQueue);
      firstTimer !== null && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
    }
}
function flushWork(initialTime) {
  !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, cancelHostTimeout()), isPerformingWork = !0;
  let previousPriorityLevel = currentPriorityLevel;
  try {
    if (!1)
      try {
        return workLoop(initialTime);
      } catch (error) {
        if (currentTask !== null) {
          let currentTime = getCurrentTime();
          markTaskErrored(currentTask, currentTime), currentTask.isQueued = !1;
        }
        throw error;
      }
    else
      return workLoop(initialTime);
  } finally {
    if (currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1, !1) {
      let currentTime = getCurrentTime();
      markSchedulerSuspended(currentTime);
    }
  }
}
function workLoop(initialTime) {
  let currentTime = initialTime;
  for (advanceTimers(currentTime), currentTask = peek(taskQueue); currentTask !== null && !(!!1 && currentTask.expirationTime > currentTime && shouldYieldToHost()); ) {
    let callback = currentTask.callback;
    if (typeof callback == "function") {
      currentTask.callback = null, currentPriorityLevel = currentTask.priorityLevel;
      let didUserCallbackTimeout = currentTask.expirationTime <= currentTime;
      !1;
      let continuationCallback = callback(didUserCallbackTimeout);
      if (currentTime = getCurrentTime(), typeof continuationCallback == "function")
        return currentTask.callback = continuationCallback, !1, advanceTimers(currentTime), !0;
      !1, currentTask === peek(taskQueue) && pop(taskQueue), advanceTimers(currentTime);
    } else
      pop(taskQueue);
    if (currentTask = peek(taskQueue), !1)
      break;
  }
  if (currentTask !== null)
    return !0;
  {
    let firstTimer = peek(timerQueue);
    return firstTimer !== null && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime), !1;
  }
}
function unstable_runWithPriority(priorityLevel, eventHandler) {
  switch (priorityLevel) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      break;
    default:
      priorityLevel = 3;
  }
  var previousPriorityLevel = currentPriorityLevel;
  currentPriorityLevel = priorityLevel;
  try {
    return eventHandler();
  } finally {
    currentPriorityLevel = previousPriorityLevel;
  }
}
function unstable_next(eventHandler) {
  var priorityLevel;
  switch (currentPriorityLevel) {
    case 1:
    case 2:
    case 3:
      priorityLevel = 3;
      break;
    default:
      priorityLevel = currentPriorityLevel;
      break;
  }
  var previousPriorityLevel = currentPriorityLevel;
  currentPriorityLevel = priorityLevel;
  try {
    return eventHandler();
  } finally {
    currentPriorityLevel = previousPriorityLevel;
  }
}
function unstable_wrapCallback(callback) {
  var parentPriorityLevel = currentPriorityLevel;
  return function() {
    var previousPriorityLevel = currentPriorityLevel;
    currentPriorityLevel = parentPriorityLevel;
    try {
      return callback.apply(this, arguments);
    } finally {
      currentPriorityLevel = previousPriorityLevel;
    }
  };
}
function unstable_scheduleCallback(priorityLevel, callback, options) {
  var currentTime = getCurrentTime(), startTime2;
  if (typeof options == "object" && options !== null) {
    var delay = options.delay;
    typeof delay == "number" && delay > 0 ? startTime2 = currentTime + delay : startTime2 = currentTime;
  } else
    startTime2 = currentTime;
  var timeout;
  switch (priorityLevel) {
    case 1:
      timeout = -1;
      break;
    case 2:
      timeout = 250;
      break;
    case 5:
      timeout = maxSigned31BitInt;
      break;
    case 4:
      timeout = 1e4;
      break;
    case 3:
    default:
      timeout = 5e3;
      break;
  }
  var expirationTime = startTime2 + timeout, newTask = {
    id: taskIdCounter++,
    callback,
    priorityLevel,
    startTime: startTime2,
    expirationTime,
    sortIndex: -1
  };
  return !1, startTime2 > currentTime ? (newTask.sortIndex = startTime2, push(timerQueue, newTask), peek(taskQueue) === null && newTask === peek(timerQueue) && (isHostTimeoutScheduled ? cancelHostTimeout() : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, startTime2 - currentTime))) : (newTask.sortIndex = expirationTime, push(taskQueue, newTask), !1, !isHostCallbackScheduled && !isPerformingWork && (isHostCallbackScheduled = !0, requestHostCallback())), newTask;
}
function unstable_cancelCallback(task) {
  if (!1) {
    let currentTime = getCurrentTime();
    markTaskCanceled(task, currentTime), task.isQueued = !1;
  }
  task.callback = null;
}
function unstable_getCurrentPriorityLevel() {
  return currentPriorityLevel;
}
var isMessageLoopRunning = !1, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
function shouldYieldToHost() {
  return !!1 && !0 && needsPaint ? !0 : !(getCurrentTime() - startTime < frameInterval);
}
function requestPaint() {
  needsPaint = !0;
}
function forceFrameRate(fps) {
  if (fps < 0 || fps > 125) {
    console.error(
      "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
    );
    return;
  }
  fps > 0 ? frameInterval = Math.floor(1e3 / fps) : frameInterval = 5;
}
var performWorkUntilDeadline = () => {
  if (needsPaint = !1, isMessageLoopRunning) {
    let currentTime = getCurrentTime();
    startTime = currentTime;
    let hasMoreWork = !0;
    try {
      hasMoreWork = flushWork(currentTime);
    } finally {
      hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
    }
  }
}, schedulePerformWorkUntilDeadline;
if (typeof localSetImmediate == "function")
  schedulePerformWorkUntilDeadline = () => {
    localSetImmediate(performWorkUntilDeadline);
  };
else if (typeof MessageChannel < "u") {
  let channel = new MessageChannel(), port = channel.port2;
  channel.port1.onmessage = performWorkUntilDeadline, schedulePerformWorkUntilDeadline = () => {
    port.postMessage(null);
  };
} else
  schedulePerformWorkUntilDeadline = () => {
    localSetTimeout(performWorkUntilDeadline, 0);
  };
function requestHostCallback() {
  isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
}
function requestHostTimeout(callback, ms) {
  taskTimeoutID = localSetTimeout(() => {
    callback(getCurrentTime());
  }, ms);
}
function cancelHostTimeout() {
  localClearTimeout(taskTimeoutID), taskTimeoutID = -1;
}
var unstable_Profiling = null;

// ../facebook/react/packages/react-reconciler/src/Scheduler.js
var scheduleCallback = unstable_scheduleCallback, cancelCallback = unstable_cancelCallback, shouldYield = shouldYieldToHost, requestPaint2 = requestPaint, now = getCurrentTime, getCurrentPriorityLevel = unstable_getCurrentPriorityLevel, ImmediatePriority2 = 1, UserBlockingPriority2 = 2, NormalPriority2 = 3, LowPriority2 = 4, IdlePriority2 = 5, log2 = void 0, unstable_setDisableYieldValue2 = void 0;

// ../facebook/react/packages/react-reconciler/src/ReactFiberDevToolsHook.js
var rendererID = null, injectedHook = null, injectedProfilingHooks = null;
var isDevToolsPresent = typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u";
function injectInternals(internals) {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u")
    return !1;
  let hook = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (hook.isDisabled || !hook.supportsFiber)
    return !0;
  try {
    rendererID = hook.inject(internals), injectedHook = hook;
  } catch {
  }
  return !!hook.checkDCE;
}
function onCommitRoot(root, eventPriority) {
  if (injectedHook && typeof injectedHook.onCommitFiberRoot == "function")
    try {
      let didError = (root.current.flags & DidCapture) === DidCapture;
      if (!1) {
        let schedulerPriority;
        switch (eventPriority) {
          case DiscreteEventPriority:
            schedulerPriority = ImmediatePriority2;
            break;
          case ContinuousEventPriority:
            schedulerPriority = UserBlockingPriority2;
            break;
          case DefaultEventPriority:
            schedulerPriority = NormalPriority2;
            break;
          case IdleEventPriority:
            schedulerPriority = IdlePriority2;
            break;
          default:
            schedulerPriority = NormalPriority2;
            break;
        }
        injectedHook.onCommitFiberRoot(
          rendererID,
          root,
          schedulerPriority,
          didError
        );
      } else
        injectedHook.onCommitFiberRoot(rendererID, root, void 0, didError);
    } catch {
    }
}
function onPostCommitRoot(root) {
  if (injectedHook && typeof injectedHook.onPostCommitFiberRoot == "function")
    try {
      injectedHook.onPostCommitFiberRoot(rendererID, root);
    } catch {
    }
}
function onCommitUnmount(fiber) {
  if (injectedHook && typeof injectedHook.onCommitFiberUnmount == "function")
    try {
      injectedHook.onCommitFiberUnmount(rendererID, fiber);
    } catch {
    }
}
function setIsStrictModeForDevtools(newIsStrictMode) {
  if (typeof log2 == "function" && unstable_setDisableYieldValue2(newIsStrictMode), injectedHook && typeof injectedHook.setStrictMode == "function")
    try {
      injectedHook.setStrictMode(rendererID, newIsStrictMode);
    } catch {
    }
}
function injectProfilingHooks(profilingHooks) {
  injectedProfilingHooks = profilingHooks;
}
function markCommitStarted(lanes) {
  !1;
}
function markCommitStopped() {
  !1;
}
function markComponentRenderStarted(fiber) {
  !1;
}
function markComponentRenderStopped() {
  !1;
}
function markComponentPassiveEffectMountStarted(fiber) {
  !1;
}
function markComponentPassiveEffectMountStopped() {
  !1;
}
function markComponentPassiveEffectUnmountStarted(fiber) {
  !1;
}
function markComponentPassiveEffectUnmountStopped() {
  !1;
}
function markComponentLayoutEffectMountStarted(fiber) {
  !1;
}
function markComponentLayoutEffectMountStopped() {
  !1;
}
function markComponentLayoutEffectUnmountStarted(fiber) {
  !1;
}
function markComponentLayoutEffectUnmountStopped() {
  !1;
}
function markComponentErrored(fiber, thrownValue, lanes) {
  !1;
}
function markComponentSuspended(fiber, wakeable, lanes) {
  !1;
}
function markLayoutEffectsStarted(lanes) {
  !1;
}
function markLayoutEffectsStopped() {
  !1;
}
function markPassiveEffectsStarted(lanes) {
  !1;
}
function markPassiveEffectsStopped() {
  !1;
}
function markRenderStarted(lanes) {
  !1;
}
function markRenderYielded() {
  !1;
}
function markRenderStopped() {
  !1;
}
function markRenderScheduled(lane) {
  !1;
}
function markForceUpdateScheduled(fiber, lane) {
  !1;
}
function markStateUpdateScheduled(fiber, lane) {
  !1;
}

// ../facebook/react/packages/react-reconciler/src/clz32.js
var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback, log3 = Math.log, LN2 = Math.LN2;
function clz32Fallback(x) {
  let asUint = x >>> 0;
  return asUint === 0 ? 32 : 31 - (log3(asUint) / LN2 | 0) | 0;
}

// ../facebook/react/packages/react-reconciler/src/ReactFiberLane.js
var TotalLanes = 31, NoLanes = (
  /*                        */
  0
), NoLane = (
  /*                          */
  0
), SyncHydrationLane = (
  /*               */
  1
), SyncLane = (
  /*                        */
  2
), SyncLaneIndex = 1, InputContinuousHydrationLane = (
  /*    */
  4
), InputContinuousLane = (
  /*             */
  8
), DefaultHydrationLane = (
  /*            */
  16
), DefaultLane = (
  /*                     */
  32
), SyncUpdateLanes = SyncLane | InputContinuousLane | DefaultLane, GestureLane = (
  /*                     */
  64
), TransitionHydrationLane = (
  /*                */
  128
), TransitionLanes = (
  /*                       */
  4194048
), TransitionLane1 = (
  /*                        */
  256
), TransitionLane2 = (
  /*                        */
  512
), TransitionLane3 = (
  /*                        */
  1024
), TransitionLane4 = (
  /*                        */
  2048
), TransitionLane5 = (
  /*                        */
  4096
), TransitionLane6 = (
  /*                        */
  8192
), TransitionLane7 = (
  /*                        */
  16384
), TransitionLane8 = (
  /*                        */
  32768
), TransitionLane9 = (
  /*                        */
  65536
), TransitionLane10 = (
  /*                       */
  131072
), TransitionLane11 = (
  /*                       */
  262144
), TransitionLane12 = (
  /*                       */
  524288
), TransitionLane13 = (
  /*                       */
  1048576
), TransitionLane14 = (
  /*                       */
  2097152
), SomeTransitionLane = TransitionLane1, TransitionUpdateLanes = TransitionLane1 | TransitionLane2 | TransitionLane3 | TransitionLane4 | TransitionLane5 | TransitionLane6 | TransitionLane7 | TransitionLane8 | TransitionLane9 | TransitionLane10, TransitionDeferredLanes = TransitionLane11 | TransitionLane12 | TransitionLane13 | TransitionLane14, RetryLanes = (
  /*                            */
  62914560
), RetryLane1 = (
  /*                             */
  4194304
), RetryLane2 = (
  /*                             */
  8388608
), RetryLane3 = (
  /*                             */
  16777216
), RetryLane4 = (
  /*                             */
  33554432
), SomeRetryLane = RetryLane1, SelectiveHydrationLane = (
  /*          */
  67108864
), NonIdleLanes = (
  /*                          */
  134217727
), IdleHydrationLane = (
  /*               */
  134217728
), IdleLane = (
  /*                        */
  268435456
), OffscreenLane = (
  /*                   */
  536870912
), DeferredLane = (
  /*                    */
  1073741824
), UpdateLanes = SyncLane | InputContinuousLane | DefaultLane | TransitionUpdateLanes, HydrationLanes = SyncHydrationLane | InputContinuousHydrationLane | DefaultHydrationLane | TransitionHydrationLane | SelectiveHydrationLane | IdleHydrationLane;
function getLabelForLane(lane) {
  if (!1) {
    if (lane & SyncHydrationLane)
      return "SyncHydrationLane";
    if (lane & SyncLane)
      return "Sync";
    if (lane & InputContinuousHydrationLane)
      return "InputContinuousHydration";
    if (lane & InputContinuousLane)
      return "InputContinuous";
    if (lane & DefaultHydrationLane)
      return "DefaultHydration";
    if (lane & DefaultLane)
      return "Default";
    if (lane & TransitionHydrationLane)
      return "TransitionHydration";
    if (lane & TransitionLanes)
      return "Transition";
    if (lane & RetryLanes)
      return "Retry";
    if (lane & SelectiveHydrationLane)
      return "SelectiveHydration";
    if (lane & IdleHydrationLane)
      return "IdleHydration";
    if (lane & IdleLane)
      return "Idle";
    if (lane & OffscreenLane)
      return "Offscreen";
    if (lane & DeferredLane)
      return "Deferred";
  }
}
var NoTimestamp = -1, nextTransitionUpdateLane = TransitionLane1, nextTransitionDeferredLane = TransitionLane11, nextRetryLane = RetryLane1;
function getHighestPriorityLanes(lanes) {
  let pendingSyncLanes = lanes & SyncUpdateLanes;
  if (pendingSyncLanes !== 0)
    return pendingSyncLanes;
  switch (getHighestPriorityLane(lanes)) {
    case SyncHydrationLane:
      return SyncHydrationLane;
    case SyncLane:
      return SyncLane;
    case InputContinuousHydrationLane:
      return InputContinuousHydrationLane;
    case InputContinuousLane:
      return InputContinuousLane;
    case DefaultHydrationLane:
      return DefaultHydrationLane;
    case DefaultLane:
      return DefaultLane;
    case GestureLane:
      return GestureLane;
    case TransitionHydrationLane:
      return TransitionHydrationLane;
    case TransitionLane1:
    case TransitionLane2:
    case TransitionLane3:
    case TransitionLane4:
    case TransitionLane5:
    case TransitionLane6:
    case TransitionLane7:
    case TransitionLane8:
    case TransitionLane9:
    case TransitionLane10:
      return getHighestPriorityLane(lanes);
    case TransitionLane11:
    case TransitionLane12:
    case TransitionLane13:
    case TransitionLane14:
      return lanes & TransitionDeferredLanes;
    case RetryLane1:
    case RetryLane2:
    case RetryLane3:
    case RetryLane4:
      return lanes & RetryLanes;
    case SelectiveHydrationLane:
      return SelectiveHydrationLane;
    case IdleHydrationLane:
      return IdleHydrationLane;
    case IdleLane:
      return IdleLane;
    case OffscreenLane:
      return OffscreenLane;
    case DeferredLane:
      return NoLanes;
    default:
      return lanes;
  }
}
function getNextLanes(root, wipLanes, rootHasPendingCommit) {
  let pendingLanes = root.pendingLanes;
  if (pendingLanes === NoLanes)
    return NoLanes;
  let nextLanes = NoLanes, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes, warmLanes = root.warmLanes, nonIdlePendingLanes = pendingLanes & NonIdleLanes;
  if (nonIdlePendingLanes !== NoLanes) {
    let nonIdleUnblockedLanes = nonIdlePendingLanes & ~suspendedLanes;
    if (nonIdleUnblockedLanes !== NoLanes)
      nextLanes = getHighestPriorityLanes(nonIdleUnblockedLanes);
    else {
      let nonIdlePingedLanes = nonIdlePendingLanes & pingedLanes;
      if (nonIdlePingedLanes !== NoLanes)
        nextLanes = getHighestPriorityLanes(nonIdlePingedLanes);
      else if (!rootHasPendingCommit) {
        let lanesToPrewarm = nonIdlePendingLanes & ~warmLanes;
        lanesToPrewarm !== NoLanes && (nextLanes = getHighestPriorityLanes(lanesToPrewarm));
      }
    }
  } else {
    let unblockedLanes = pendingLanes & ~suspendedLanes;
    if (unblockedLanes !== NoLanes)
      nextLanes = getHighestPriorityLanes(unblockedLanes);
    else if (pingedLanes !== NoLanes)
      nextLanes = getHighestPriorityLanes(pingedLanes);
    else if (!rootHasPendingCommit) {
      let lanesToPrewarm = pendingLanes & ~warmLanes;
      lanesToPrewarm !== NoLanes && (nextLanes = getHighestPriorityLanes(lanesToPrewarm));
    }
  }
  if (nextLanes === NoLanes)
    return NoLanes;
  if (wipLanes !== NoLanes && wipLanes !== nextLanes && // If we already suspended with a delay, then interrupting is fine. Don't
  // bother waiting until the root is complete.
  (wipLanes & suspendedLanes) === NoLanes) {
    let nextLane = getHighestPriorityLane(nextLanes), wipLane = getHighestPriorityLane(wipLanes);
    if (
      // Tests whether the next lane is equal or lower priority than the wip
      // one. This works because the bits decrease in priority as you go left.
      nextLane >= wipLane || // Default priority updates should not interrupt transition updates. The
      // only difference between default updates and transition updates is that
      // default updates do not support refresh transitions.
      nextLane === DefaultLane && (wipLane & TransitionLanes) !== NoLanes
    )
      return wipLanes;
  }
  return nextLanes;
}
function getNextLanesToFlushSync(root, extraLanesToForceSync) {
  let lanesToFlush = SyncUpdateLanes | extraLanesToForceSync, pendingLanes = root.pendingLanes;
  if (pendingLanes === NoLanes)
    return NoLanes;
  let suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes, unblockedLanesWithMatchingPriority = pendingLanes & ~(suspendedLanes & ~pingedLanes) & getLanesOfEqualOrHigherPriority(lanesToFlush);
  return unblockedLanesWithMatchingPriority & HydrationLanes ? unblockedLanesWithMatchingPriority & HydrationLanes | SyncHydrationLane : unblockedLanesWithMatchingPriority ? unblockedLanesWithMatchingPriority | SyncLane : NoLanes;
}
function checkIfRootIsPrerendering(root, renderLanes) {
  let pendingLanes = root.pendingLanes, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes;
  return (pendingLanes & ~(suspendedLanes & ~pingedLanes) & renderLanes) === 0;
}
function getEntangledLanes(root, renderLanes) {
  let entangledLanes = renderLanes;
  (entangledLanes & InputContinuousLane) !== NoLanes && (entangledLanes |= entangledLanes & DefaultLane);
  let allEntangledLanes = root.entangledLanes;
  if (allEntangledLanes !== NoLanes) {
    let entanglements = root.entanglements, lanes = entangledLanes & allEntangledLanes;
    for (; lanes > 0; ) {
      let index = pickArbitraryLaneIndex(lanes), lane = 1 << index;
      entangledLanes |= entanglements[index], lanes &= ~lane;
    }
  }
  return entangledLanes;
}
function computeExpirationTime(lane, currentTime) {
  switch (lane) {
    case SyncHydrationLane:
    case SyncLane:
    case InputContinuousHydrationLane:
    case InputContinuousLane:
    case GestureLane:
      return currentTime + 250;
    case DefaultHydrationLane:
    case DefaultLane:
    case TransitionHydrationLane:
    case TransitionLane1:
    case TransitionLane2:
    case TransitionLane3:
    case TransitionLane4:
    case TransitionLane5:
    case TransitionLane6:
    case TransitionLane7:
    case TransitionLane8:
    case TransitionLane9:
    case TransitionLane10:
    case TransitionLane11:
    case TransitionLane12:
    case TransitionLane13:
    case TransitionLane14:
      return currentTime + 5e3;
    case RetryLane1:
    case RetryLane2:
    case RetryLane3:
    case RetryLane4:
      return NoTimestamp;
    case SelectiveHydrationLane:
    case IdleHydrationLane:
    case IdleLane:
    case OffscreenLane:
    case DeferredLane:
      return NoTimestamp;
    default:
      return NoTimestamp;
  }
}
function markStarvedLanesAsExpired(root, currentTime) {
  let pendingLanes = root.pendingLanes, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes, expirationTimes = root.expirationTimes, lanes = pendingLanes & ~RetryLanes;
  for (; lanes > 0; ) {
    let index = pickArbitraryLaneIndex(lanes), lane = 1 << index, expirationTime = expirationTimes[index];
    expirationTime === NoTimestamp ? ((lane & suspendedLanes) === NoLanes || (lane & pingedLanes) !== NoLanes) && (expirationTimes[index] = computeExpirationTime(lane, currentTime)) : expirationTime <= currentTime && (root.expiredLanes |= lane), lanes &= ~lane;
  }
}
function getHighestPriorityPendingLanes(root) {
  return getHighestPriorityLanes(root.pendingLanes);
}
function getLanesToRetrySynchronouslyOnError(root, originallyAttemptedLanes) {
  if (root.errorRecoveryDisabledLanes & originallyAttemptedLanes)
    return NoLanes;
  let everythingButOffscreen = root.pendingLanes & ~OffscreenLane;
  return everythingButOffscreen !== NoLanes ? everythingButOffscreen : everythingButOffscreen & OffscreenLane ? OffscreenLane : NoLanes;
}
function includesSyncLane(lanes) {
  return (lanes & (SyncLane | SyncHydrationLane)) !== NoLanes;
}
function includesNonIdleWork(lanes) {
  return (lanes & NonIdleLanes) !== NoLanes;
}
function includesOnlyRetries(lanes) {
  return (lanes & RetryLanes) === lanes;
}
function includesOnlyNonUrgentLanes(lanes) {
  let UrgentLanes = SyncLane | InputContinuousLane | DefaultLane | GestureLane;
  return (lanes & UrgentLanes) === NoLanes;
}
function includesOnlyTransitions(lanes) {
  return (lanes & TransitionLanes) === lanes;
}
function includesTransitionLane(lanes) {
  return (lanes & TransitionLanes) !== NoLanes;
}
function includesRetryLane(lanes) {
  return (lanes & RetryLanes) !== NoLanes;
}
function includesIdleGroupLanes(lanes) {
  return (lanes & (SelectiveHydrationLane | IdleHydrationLane | IdleLane | OffscreenLane | DeferredLane)) !== NoLanes;
}
function includesOnlyHydrationLanes(lanes) {
  return (lanes & HydrationLanes) === lanes;
}
function includesOnlyOffscreenLanes(lanes) {
  return (lanes & OffscreenLane) === lanes;
}
function includesOnlyHydrationOrOffscreenLanes(lanes) {
  return (lanes & (HydrationLanes | OffscreenLane)) === lanes;
}
function includesOnlyViewTransitionEligibleLanes(lanes) {
  return (lanes & (TransitionLanes | RetryLanes | IdleLane)) === lanes;
}
function includesOnlySuspenseyCommitEligibleLanes(lanes) {
  return (lanes & (TransitionLanes | RetryLanes | IdleLane | GestureLane)) === lanes;
}
function includesLoadingIndicatorLanes(lanes) {
  return (lanes & (SyncLane | DefaultLane)) !== NoLanes;
}
function includesBlockingLane(lanes) {
  let SyncDefaultLanes = SyncHydrationLane | SyncLane | InputContinuousHydrationLane | InputContinuousLane | DefaultHydrationLane | DefaultLane | GestureLane;
  return (lanes & SyncDefaultLanes) !== NoLanes;
}
function includesExpiredLane(root, lanes) {
  return (lanes & root.expiredLanes) !== NoLanes;
}
function isBlockingLane(lane) {
  let SyncDefaultLanes = SyncHydrationLane | SyncLane | InputContinuousHydrationLane | InputContinuousLane | DefaultHydrationLane | DefaultLane | GestureLane;
  return (lane & SyncDefaultLanes) !== NoLanes;
}
function isTransitionLane(lane) {
  return (lane & TransitionLanes) !== NoLanes;
}
function isGestureRender(lanes) {
  return !1;
}
function claimNextTransitionUpdateLane() {
  let lane = nextTransitionUpdateLane;
  return nextTransitionUpdateLane <<= 1, (nextTransitionUpdateLane & TransitionUpdateLanes) === NoLanes && (nextTransitionUpdateLane = TransitionLane1), lane;
}
function claimNextTransitionDeferredLane() {
  let lane = nextTransitionDeferredLane;
  return nextTransitionDeferredLane <<= 1, (nextTransitionDeferredLane & TransitionDeferredLanes) === NoLanes && (nextTransitionDeferredLane = TransitionLane11), lane;
}
function claimNextRetryLane() {
  let lane = nextRetryLane;
  return nextRetryLane <<= 1, (nextRetryLane & RetryLanes) === NoLanes && (nextRetryLane = RetryLane1), lane;
}
function getHighestPriorityLane(lanes) {
  return lanes & -lanes;
}
function getLanesOfEqualOrHigherPriority(lanes) {
  return (1 << 31 - clz32(lanes) + 1) - 1;
}
function pickArbitraryLane(lanes) {
  return getHighestPriorityLane(lanes);
}
function pickArbitraryLaneIndex(lanes) {
  return 31 - clz32(lanes);
}
function laneToIndex(lane) {
  return pickArbitraryLaneIndex(lane);
}
function includesSomeLane(a, b) {
  return (a & b) !== NoLanes;
}
function isSubsetOfLanes(set, subset) {
  return (set & subset) === subset;
}
function mergeLanes(a, b) {
  return a | b;
}
function removeLanes(set, subset) {
  return set & ~subset;
}
function intersectLanes(a, b) {
  return a & b;
}
function higherPriorityLane(a, b) {
  return a !== NoLane && a < b ? a : b;
}
function createLaneMap(initial) {
  let laneMap = [];
  for (let i = 0; i < TotalLanes; i++)
    laneMap.push(initial);
  return laneMap;
}
function markRootUpdated(root, updateLane) {
  root.pendingLanes |= updateLane, !1, updateLane !== IdleLane && (root.suspendedLanes = NoLanes, root.pingedLanes = NoLanes, root.warmLanes = NoLanes);
}
function markRootSuspended(root, suspendedLanes, spawnedLane, didAttemptEntireTree) {
  root.suspendedLanes |= suspendedLanes, root.pingedLanes &= ~suspendedLanes, didAttemptEntireTree && (root.warmLanes |= suspendedLanes);
  let expirationTimes = root.expirationTimes, lanes = suspendedLanes;
  for (; lanes > 0; ) {
    let index = pickArbitraryLaneIndex(lanes), lane = 1 << index;
    expirationTimes[index] = NoTimestamp, lanes &= ~lane;
  }
  spawnedLane !== NoLane && markSpawnedDeferredLane(root, spawnedLane, suspendedLanes);
}
function markRootPinged(root, pingedLanes) {
  root.pingedLanes |= root.suspendedLanes & pingedLanes, root.warmLanes &= ~pingedLanes;
}
function markRootFinished(root, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
  let previouslyPendingLanes = root.pendingLanes, noLongerPendingLanes = previouslyPendingLanes & ~remainingLanes;
  root.pendingLanes = remainingLanes, root.suspendedLanes = NoLanes, root.pingedLanes = NoLanes, root.warmLanes = NoLanes, !1, root.expiredLanes &= remainingLanes, root.entangledLanes &= remainingLanes, root.errorRecoveryDisabledLanes &= remainingLanes, root.shellSuspendCounter = 0;
  let entanglements = root.entanglements, expirationTimes = root.expirationTimes, hiddenUpdates = root.hiddenUpdates, lanes = noLongerPendingLanes;
  for (; lanes > 0; ) {
    let index = pickArbitraryLaneIndex(lanes), lane = 1 << index;
    entanglements[index] = NoLanes, expirationTimes[index] = NoTimestamp;
    let hiddenUpdatesForLane = hiddenUpdates[index];
    if (hiddenUpdatesForLane !== null) {
      hiddenUpdates[index] = null;
      for (let i = 0; i < hiddenUpdatesForLane.length; i++) {
        let update = hiddenUpdatesForLane[i];
        update !== null && (update.lane &= ~OffscreenLane);
      }
    }
    lanes &= ~lane;
  }
  if (spawnedLane !== NoLane && markSpawnedDeferredLane(
    root,
    spawnedLane,
    // This render finished successfully without suspending, so we don't need
    // to entangle the spawned task with the parent task.
    NoLanes
  ), suspendedRetryLanes !== NoLanes && // Note that we only do this if there were no updates since we started
  // rendering. This mirrors the logic in markRootUpdated — whenever we
  // receive an update, we reset all the suspended and pinged lanes.
  updatedLanes === NoLanes && !(root.tag === 0)) {
    let freshlySpawnedRetryLanes = suspendedRetryLanes & // Remove any retry lane that was already pending before our just-finished
    // attempt, and also wasn't included in that attempt.
    ~(previouslyPendingLanes & ~finishedLanes);
    root.suspendedLanes |= freshlySpawnedRetryLanes;
  }
}
function markSpawnedDeferredLane(root, spawnedLane, entangledLanes) {
  root.pendingLanes |= spawnedLane, root.suspendedLanes &= ~spawnedLane;
  let spawnedLaneIndex = laneToIndex(spawnedLane);
  root.entangledLanes |= spawnedLane, root.entanglements[spawnedLaneIndex] |= DeferredLane | // If the parent render task suspended, we must also entangle those lanes
  // with the spawned task, so that the deferred task includes all the same
  // updates that the parent task did. We can exclude any lane that is not
  // used for updates (e.g. Offscreen).
  entangledLanes & UpdateLanes;
}
function markRootEntangled(root, entangledLanes) {
  let rootEntangledLanes = root.entangledLanes |= entangledLanes, entanglements = root.entanglements, lanes = rootEntangledLanes;
  for (; lanes; ) {
    let index = pickArbitraryLaneIndex(lanes), lane = 1 << index;
    // Is this one of the newly entangled lanes?
    lane & entangledLanes | // Is this lane transitively entangled with the newly entangled lanes?
    entanglements[index] & entangledLanes && (entanglements[index] |= entangledLanes), lanes &= ~lane;
  }
}
function upgradePendingLanesToSync(root, lanesToUpgrade) {
  root.pendingLanes |= SyncLane, root.entangledLanes |= SyncLane;
  let lanes = lanesToUpgrade;
  for (; lanes; ) {
    let lane = 1 << pickArbitraryLaneIndex(lanes);
    root.entanglements[SyncLaneIndex] |= lane, lanes &= ~lane;
  }
}
function markHiddenUpdate(root, update, lane) {
  let index = laneToIndex(lane), hiddenUpdates = root.hiddenUpdates, hiddenUpdatesForLane = hiddenUpdates[index];
  hiddenUpdatesForLane === null ? hiddenUpdates[index] = [update] : hiddenUpdatesForLane.push(update), update.lane = lane | OffscreenLane;
}
function getBumpedLaneForHydration(root, renderLanes) {
  let renderLane = getHighestPriorityLane(renderLanes), bumpedLane = (renderLane & SyncUpdateLanes) !== NoLane ? (
    // Unify sync lanes. We don't do this inside getBumpedLaneForHydrationByLane
    // because that causes things to flush synchronously when they shouldn't.
    // TODO: This is not coherent but that's beacuse the unification is not coherent.
    // We need to get merge these into an actual single lane.
    SyncHydrationLane
  ) : getBumpedLaneForHydrationByLane(renderLane);
  return (bumpedLane & (root.suspendedLanes | renderLanes)) !== NoLane ? NoLane : bumpedLane;
}
function getBumpedLaneForHydrationByLane(lane) {
  switch (lane) {
    case SyncLane:
      lane = SyncHydrationLane;
      break;
    case InputContinuousLane:
      lane = InputContinuousHydrationLane;
      break;
    case DefaultLane:
      lane = DefaultHydrationLane;
      break;
    case TransitionLane1:
    case TransitionLane2:
    case TransitionLane3:
    case TransitionLane4:
    case TransitionLane5:
    case TransitionLane6:
    case TransitionLane7:
    case TransitionLane8:
    case TransitionLane9:
    case TransitionLane10:
    case TransitionLane11:
    case TransitionLane12:
    case TransitionLane13:
    case TransitionLane14:
    case RetryLane1:
    case RetryLane2:
    case RetryLane3:
    case RetryLane4:
      lane = TransitionHydrationLane;
      break;
    case IdleLane:
      lane = IdleHydrationLane;
      break;
    default:
      lane = NoLane;
      break;
  }
  return lane;
}
function addFiberToLanesMap(root, fiber, lanes) {
  if (!!1 || !isDevToolsPresent)
    return;
  let pendingUpdatersLaneMap = root.pendingUpdatersLaneMap;
  for (; lanes > 0; ) {
    let index = laneToIndex(lanes), lane = 1 << index;
    pendingUpdatersLaneMap[index].add(fiber), lanes &= ~lane;
  }
}
function movePendingFibersToMemoized(root, lanes) {
  if (!!1 || !isDevToolsPresent)
    return;
  let pendingUpdatersLaneMap = root.pendingUpdatersLaneMap, memoizedUpdaters = root.memoizedUpdaters;
  for (; lanes > 0; ) {
    let index = laneToIndex(lanes), lane = 1 << index, updaters = pendingUpdatersLaneMap[index];
    updaters.size > 0 && (updaters.forEach((fiber) => {
      let alternate = fiber.alternate;
      (alternate === null || !memoizedUpdaters.has(alternate)) && memoizedUpdaters.add(fiber);
    }), updaters.clear()), lanes &= ~lane;
  }
}
function addTransitionToLanesMap(root, transition, lane) {
  if (!1) {
    let transitionLanesMap = root.transitionLanes, index = laneToIndex(lane), transitions = transitionLanesMap[index];
    transitions === null && (transitions = /* @__PURE__ */ new Set()), transitions.add(transition), transitionLanesMap[index] = transitions;
  }
}
function getTransitionsForLanes(root, lanes) {
  if (!!1)
    return null;
  let transitionsForLanes = [];
  for (; lanes > 0; ) {
    let index = laneToIndex(lanes), lane = 1 << index, transitions = root.transitionLanes[index];
    transitions !== null && transitions.forEach((transition) => {
      transitionsForLanes.push(transition);
    }), lanes &= ~lane;
  }
  return transitionsForLanes.length === 0 ? null : transitionsForLanes;
}
function clearTransitionsForLanes(root, lanes) {
  if (!1)
    for (; lanes > 0; ) {
      let index = laneToIndex(lanes), lane = 1 << index;
      root.transitionLanes[index] !== null && (root.transitionLanes[index] = null), lanes &= ~lane;
    }
}
function getGroupNameOfHighestPriorityLane(lanes) {
  return lanes & (SyncHydrationLane | SyncLane | InputContinuousHydrationLane | InputContinuousLane | DefaultHydrationLane | DefaultLane) ? "Blocking" : lanes & GestureLane ? "Gesture" : lanes & (TransitionHydrationLane | TransitionLanes) ? "Transition" : lanes & RetryLanes ? "Suspense" : lanes & (SelectiveHydrationLane | IdleHydrationLane | IdleLane | OffscreenLane | DeferredLane) ? "Idle" : "Other";
}

// ../facebook/react/packages/react-reconciler/src/ReactEventPriorities.js
var NoEventPriority2 = NoLane, DiscreteEventPriority = SyncLane, ContinuousEventPriority = InputContinuousLane, DefaultEventPriority = DefaultLane, IdleEventPriority = IdleLane;
function higherEventPriority(a, b) {
  return a !== 0 && a < b ? a : b;
}
function lowerEventPriority(a, b) {
  return a === 0 || a > b ? a : b;
}
function isHigherEventPriority(a, b) {
  return a !== 0 && a < b;
}
function lanesToEventPriority(lanes) {
  let lane = getHighestPriorityLane(lanes);
  return isHigherEventPriority(DiscreteEventPriority, lane) ? isHigherEventPriority(ContinuousEventPriority, lane) ? includesNonIdleWork(lane) ? DefaultEventPriority : IdleEventPriority : ContinuousEventPriority : DiscreteEventPriority;
}

export {
  ReactDOMSharedInternals_default,
  isValidContainer,
  createPortal,
  NoFlags,
  PerformedWork,
  Placement,
  DidCapture,
  Hydrating,
  Update,
  Cloned,
  ChildDeletion,
  ContentReset,
  Callback,
  ForceClientRender,
  Ref,
  Snapshot,
  Passive,
  Visibility,
  StoreConsistency,
  Hydrate,
  ScheduleRetry,
  ShouldSuspendCommit,
  ViewTransitionNamedMount,
  DidDefer,
  FormReset,
  AffectedParentLayout,
  LifecycleEffectMask,
  HostEffectMask,
  Incomplete,
  ShouldCapture,
  ForceUpdateForLegacySuspense,
  DidPropagateContext,
  NeedsPropagation,
  Forked,
  LayoutStatic,
  RefStatic,
  PassiveStatic,
  MaySuspendCommit,
  ViewTransitionNamedStatic,
  ViewTransitionStatic,
  ViewTransitionStaticParent,
  PortalStatic,
  PlacementDEV,
  BeforeMutationMask,
  BeforeAndAfterMutationTransitionMask,
  MutationMask,
  LayoutMask,
  PassiveMask,
  PassiveTransitionMask,
  StaticMask,
  NormalPriority,
  unstable_scheduleCallback,
  scheduler_exports,
  scheduleCallback,
  cancelCallback,
  shouldYield,
  requestPaint2 as requestPaint,
  now,
  getCurrentPriorityLevel,
  ImmediatePriority2 as ImmediatePriority,
  UserBlockingPriority2 as UserBlockingPriority,
  NormalPriority2,
  LowPriority2 as LowPriority,
  IdlePriority2 as IdlePriority,
  isDevToolsPresent,
  injectInternals,
  onCommitRoot,
  onPostCommitRoot,
  onCommitUnmount,
  setIsStrictModeForDevtools,
  injectProfilingHooks,
  markCommitStarted,
  markCommitStopped,
  markComponentRenderStarted,
  markComponentRenderStopped,
  markComponentPassiveEffectMountStarted,
  markComponentPassiveEffectMountStopped,
  markComponentPassiveEffectUnmountStarted,
  markComponentPassiveEffectUnmountStopped,
  markComponentLayoutEffectMountStarted,
  markComponentLayoutEffectMountStopped,
  markComponentLayoutEffectUnmountStarted,
  markComponentLayoutEffectUnmountStopped,
  markComponentErrored,
  markComponentSuspended,
  markLayoutEffectsStarted,
  markLayoutEffectsStopped,
  markPassiveEffectsStarted,
  markPassiveEffectsStopped,
  markRenderStarted,
  markRenderYielded,
  markRenderStopped,
  markRenderScheduled,
  markForceUpdateScheduled,
  markStateUpdateScheduled,
  clz32,
  TotalLanes,
  NoLanes,
  NoLane,
  SyncLane,
  DefaultLane,
  SyncUpdateLanes,
  GestureLane,
  SomeTransitionLane,
  SomeRetryLane,
  SelectiveHydrationLane,
  IdleLane,
  OffscreenLane,
  DeferredLane,
  UpdateLanes,
  getLabelForLane,
  NoTimestamp,
  getNextLanes,
  getNextLanesToFlushSync,
  checkIfRootIsPrerendering,
  getEntangledLanes,
  markStarvedLanesAsExpired,
  getHighestPriorityPendingLanes,
  getLanesToRetrySynchronouslyOnError,
  includesSyncLane,
  includesNonIdleWork,
  includesOnlyRetries,
  includesOnlyNonUrgentLanes,
  includesOnlyTransitions,
  includesTransitionLane,
  includesRetryLane,
  includesIdleGroupLanes,
  includesOnlyHydrationLanes,
  includesOnlyOffscreenLanes,
  includesOnlyHydrationOrOffscreenLanes,
  includesOnlyViewTransitionEligibleLanes,
  includesOnlySuspenseyCommitEligibleLanes,
  includesLoadingIndicatorLanes,
  includesBlockingLane,
  includesExpiredLane,
  isBlockingLane,
  isTransitionLane,
  isGestureRender,
  claimNextTransitionUpdateLane,
  claimNextTransitionDeferredLane,
  claimNextRetryLane,
  getHighestPriorityLane,
  pickArbitraryLane,
  includesSomeLane,
  isSubsetOfLanes,
  mergeLanes,
  removeLanes,
  intersectLanes,
  higherPriorityLane,
  createLaneMap,
  markRootUpdated,
  markRootSuspended,
  markRootPinged,
  markRootFinished,
  markRootEntangled,
  upgradePendingLanesToSync,
  markHiddenUpdate,
  getBumpedLaneForHydration,
  getBumpedLaneForHydrationByLane,
  addFiberToLanesMap,
  movePendingFibersToMemoized,
  addTransitionToLanesMap,
  getTransitionsForLanes,
  clearTransitionsForLanes,
  getGroupNameOfHighestPriorityLane,
  NoEventPriority2 as NoEventPriority,
  DiscreteEventPriority,
  ContinuousEventPriority,
  DefaultEventPriority,
  IdleEventPriority,
  higherEventPriority,
  lowerEventPriority,
  isHigherEventPriority,
  lanesToEventPriority,
  NotPending,
  useFormStatus,
  useFormState,
  requestFormReset2 as requestFormReset
};
