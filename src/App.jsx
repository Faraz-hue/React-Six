
import Accordion from './components/Accordion'
import RandomColor from './components/RandomColor'
import StarRating from './components/StarRating'
import ImageSlider from './components/ImageSlider'
import LoadMoreData from './components/LoadMoreData'
import TreeView from './components/tree-view/TreeView'
import menus from './components/tree-view/data'
function App() {


  return (
    <>
      <TreeView menus={menus} />
      <Accordion />
      <RandomColor />
      <StarRating />
      <ImageSlider
        url="https://picsum.photos/v2/list"
        page="1"
        limit="10"
      />
      <LoadMoreData />

    </>
  )
}

export default App
