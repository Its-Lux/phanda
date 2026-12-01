const PLAIN_NUMBER = /^-?\d+(\.\d+)?$/

/**
 * Turns rows into CSV text. Every value is quoted, quotes are doubled, and
 * text that starts with = + - @ gets a leading apostrophe so a spreadsheet
 * never runs it as a formula (CSV injection). Plain numbers such as
 * "-640.00" are left alone so they stay numbers.
 */
export function toCsv(rows: (string | number)[][]): string {
  return rows
    .map((row) =>
      row
        .map((value) => {
          let text = String(value)
          if (typeof value === 'string' && /^[=+\-@]/.test(text) && !PLAIN_NUMBER.test(text)) {
            text = `'${text}`
          }
          return `"${text.replace(/"/g, '""')}"`
        })
        .join(','),
    )
    .join('\r\n')
}

/**
 * Downloads rows as a .csv file. Starts with a byte-order mark so Excel
 * opens it as UTF-8.
 */
export function downloadCsv(filename: string, rows: (string | number)[][]): void {
  const blob = new Blob(['\ufeff', toCsv(rows)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
