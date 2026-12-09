import papa from "papaparse";

import { REQUIRED_CSV_FIELDS } from "../constants/csvFields";

const findHeaderIndex = (lines) => {
  return lines.findIndex((line) => {
    const { data, error } = papa.parse(line, { delimiter: "," });

    if (error.length > 0) {
      return false;
    }

    const fields = (data[0] || []).map((field) => field.trim());

    return REQUIRED_CSV_FIELDS.every((field) => fields.includes(field));
  });
};
