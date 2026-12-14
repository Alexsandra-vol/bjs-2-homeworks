
// Задача № 1
function cachingDecoratorNew(func) {
    const cache = [];

    function wrapper(...args) {
        const hash = md5(args);
        const objectInCache = cache.find((item) => item.hash === hash);

        if (objectInCache) {
            console.log("Из кеша: " + objectInCache.value);
            return "Из кеша: " + objectInCache.value;
        }

        const result = func.apply(this, args);

        cache.push({
            hash: hash,
            value: result
        });

        if (cache.length > 5) {
            cache.shift();
        }

        console.log("Вычисляем: " + result);
        return "Вычисляем: " + result;
    }

    return wrapper;
}



 // Задача № 2

function debounceDecoratorNew(func, delay) {
    let timeoutId = null;
    let isFirstCall = true;
    let lastArgs;
    let lastThis;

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
