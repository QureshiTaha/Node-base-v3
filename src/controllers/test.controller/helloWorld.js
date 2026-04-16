
export default (dependencies) => {
    const { asyncHandler } = dependencies;
    return asyncHandler(async (req, res) => {
        res.ok("My Message", { hello: "world" });
    });
}