
const { OpenAI } = require("openai");
const openai = new OpenAI({
apiKey: process.env.OPENAI_API_KEY,
});
exports.handler = async (event) => {
if (event.httpMethod !== "POST") {
return { statusCode: 405, body: "Method Not Allowed" };
}
try {
const { messages } = JSON.parse(event.body);
const response = await openai.chat.completions.create({
model: "gpt-3.5-turbo",
messages,
});
return {
statusCode: 200,
body: JSON.stringify(response.choices[0].message),
};
} catch (error) {
return { statusCode: 500, body: error.toString() };
}
};
इसे पेस्ट करके ऊपर दिए 'Commit changes' बटन पर क्लिक कर दीजिये।
