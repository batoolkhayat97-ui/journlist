import { categoryLabels, policyLabels } from './sourceOptions.js'

function csvCell(value) {
  const text = String(value)
  const safe = /^[\s\p{Cf}]*[=+@＝＋＠－-]|^[\t\r\n]/u.test(text) ? "'" + text : text
  return '"' + safe.replaceAll('"', '""') + '"'
}

export function sourceDirectoryCsv(records) {
  const header = ['Source', 'Website', 'Domain', 'Category', 'Policy', 'Date added', 'Mock citations', 'Editorial notes']
  const rows = records.map((source) => [
    source.name, source.website, source.domain, categoryLabels[source.category],
    policyLabels[source.policy], source.addedAt, source.citations, source.notes,
  ])
  return [header, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n'
}

export function downloadSourceDirectory(records) {
  const file = new Blob(['\uFEFF', sourceDirectoryCsv(records)], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  link.download = 'journalist-ai-source-directory.csv'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
