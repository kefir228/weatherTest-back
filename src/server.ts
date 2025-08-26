import dotenv from "dotenv";

import app from "@/app";
import { config } from "@/config";

dotenv.config();

const PORT = config.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
