function tableRows(text) {
    return text.split(/\r?\n/)
        .map(line => line.trim())
        .filter(line => line.startsWith("|") && line.endsWith("|"))
        .map(line => line.slice(1, -1).split("|").map(cell => cell.trim()));
}

function normalized(text) {
    return text.normalize("NFKC")
        .replace(/[۰-۹]/g, digit => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
        .replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
        .replace(/[٫/]/g, ".")
        .replace(/٪/g, "%")
        .replace(/[\s\u200c]/g, "")
        .toLowerCase();
}

function rowKey(name) {
    const formula = name.match(/\(([A-Za-z][A-Za-z₀-₉0-9]*)\)/u);
    return normalized(formula?.[1] || name);
}

function basis(header) {
    const key = normalized(header);
    if (/w\.v|وزنی[.-]?حجمی/u.test(key)) return "w/v";
    if (/w\.w|^(?:درصد)?وزنی(?:\.وزنی)?$/u.test(key)) return "w/w";
    return key;
}

function numericCell(value) {
    const number = normalized(value).replace(/%$/, "");
    if (!/^\d+(?:\.\d+)?$/.test(number)) return null;
    return number.includes(".") ? number.replace(/0+$/, "").replace(/\.$/, "") : number;
}

export function corroboratedAnalysis(first, second) {
    const [headers, , ...rows] = tableRows(first || "");
    const [otherHeaders, , ...otherRows] = tableRows(second || "");
    if (!headers || !otherHeaders || headers.length < 2 || !rows.length || !otherRows.length) return null;

    const otherColumns = new Map(otherHeaders.map((header, index) => [basis(header), index]));
    const otherElements = new Map(otherRows.map(row => [rowKey(row[0]), row]));
    const verified = rows.map(([name, ...values]) => [name, ...headers.slice(1).map((header, index) => {
        const value = values[index] || "";
        const other = otherElements.get(rowKey(name))?.[otherColumns.get(basis(header))] || "";
        const number = numericCell(value);
        const otherNumber = numericCell(other);
        if (number === null || otherNumber === null) return "ناخوانا";
        return number === otherNumber ? value : "نیازمند تأیید";
    })]);

    return [headers, headers.map(() => "---"), ...verified].map(row => `| ${row.join(" | ")} |`).join("\n");
}
