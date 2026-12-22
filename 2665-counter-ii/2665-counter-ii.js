/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {

    let count = init;
    
    const currentCount = {

        increment() {
            return ++count;
        },

        decrement(){
            return --count;
        },

        reset(){
            return count = init;
        }
    }   

    return currentCount;    
};

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */