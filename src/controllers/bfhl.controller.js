import { getFibonacciSeries, checkPrime, getHCF, getLCM } from "../utils/math.utils.js";
import { getAIAnswer } from "../services/ai.service.js";

const EMAIL = "shivanshu0887.be23@chitkara.edu.in";

console.log("GEMINI KEY LOADED:", process.env.GEMINI_API_KEY);
export const handleBFHL = async (req, res) => {
  try {
    const payload = req.body;
    const keys = Object.keys(payload);

    if (keys.length !== 1) {
      return res.status(400).json({ is_success: false });
    }

    const operation = keys[0];
    let result;

    switch (operation) {
      case "fibonacci":
        result = getFibonacciSeries(payload[operation]);
        break;
      case "prime":
        result = payload[operation].filter(checkPrime);
        break;
      case "lcm":
        result = getLCM(payload[operation]);
        break;
      case "hcf":
        result = getHCF(payload[operation]);
        break;
      case "AI":
        result = await getAIAnswer(payload[operation], process.env.GEMINI_API_KEY);
        break;
      default:
        return res.status(400).json({ is_success: false });
    }

    res.json({
      is_success: true,
      official_email: EMAIL,
      data: result,
    });

  } catch (err) {
    console.error("BFHL Error:", err.message);
    res.status(500).json({
      is_success: false,
      error: err.message
    });
  }
};