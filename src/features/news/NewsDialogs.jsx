import ArticleDetails from './ArticleDetails.jsx'
import FactCheckModal from './FactCheckModal.jsx'

export default function NewsDialogs({ dialog, showDetails, close, factCheck }) {
  if (!dialog) return null

  const { article, result } = dialog
  return result
    ? <FactCheckModal article={article} result={result} onClose={close} onViewArticle={() => showDetails(article)} />
    : <ArticleDetails article={article} onClose={close} onFactCheck={factCheck} />
}
