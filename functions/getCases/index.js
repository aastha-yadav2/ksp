const { getCases } = require("./controller");

module.exports = async (context, basicIO) => {
    try {
        const result = await getCases();

        basicIO.write(JSON.stringify(result));
    } catch (err) {
        basicIO.write(
            JSON.stringify({
                success: false,
                error: err.message
            })
        );
    }

    context.close();
};