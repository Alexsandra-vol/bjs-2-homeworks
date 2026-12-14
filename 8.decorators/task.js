
function debounceDecoratorNew(func, delay) {
    let timeoutId = null;
    let lastArgs;
    let lastThis;
    let isFirstCall = true;

    function wrapper(...args) {
        wrapper.allCount++;

        lastArgs = args;
        lastThis = this;

        if (isFirstCall) {
            isFirstCall = false;
            wrapper.count++;
            func.apply(lastThis, lastArgs);
            return;
        }

        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            wrapper.count++;
            func.apply(lastThis, lastArgs);
            timeoutId = null;
        }, delay);
    }

    wrapper.count = 0;
    wrapper.allCount = 0;

    return wrapper;
}
