import FunctionComponent from '@components/Functions/FunctionComponent'
import ClassComponents from '@components/Functions/ClassComponents'
import User from '@components/RenderProps/user'
import Counter1 from '@components/RenderProps/Counter'
import RoutingTopic from '@components/Routing/RoutingTopic'
function Home() {
  return (
    <div>
      <FunctionComponent />
      <ClassComponents />
      <User render={(count, increment) => (
        <Counter1 count1={count} increment1={increment} />
      )}
      />
     
    </div>
  )
}

export default Home
