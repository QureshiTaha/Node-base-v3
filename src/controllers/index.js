import testController from "./test.controller/index.js";

export default (dependencies) => {
    return {
        testController: testController(dependencies),
    }
}