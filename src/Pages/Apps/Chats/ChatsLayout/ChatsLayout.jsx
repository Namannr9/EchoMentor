import { Outlet } from "react-router-dom"
import { LayoutContainer, Main } from "./ChatsLayout.styles"

const ChatsLayout = () => {
  return (
    <LayoutContainer>
    {/* <Sidebar isSidebarOpen={isSidebarOpen}/> */}
    <Main>
      {/* <Header
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      /> */}
      <Outlet />
    </Main>
  </LayoutContainer>
  )
}

export default ChatsLayout