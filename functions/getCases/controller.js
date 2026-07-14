const { getAllCases } = require("./service");

module.exports.getCases = async () => {

    const cases = await getAllCases();

    return {
        success: true,
        count: cases.length,
        data: cases
    };

};