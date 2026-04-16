import helloWorld from "./helloWorld.js";

export default (dependencies) => {
    return {
        helloWorld: helloWorld(dependencies),
    }
}