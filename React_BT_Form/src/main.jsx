import React from 'react' // Thêm dòng này nếu chưa có
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux' 
import { store } from './Redux/StoreRedux' // Kiểm tra kỹ đường dẫn file này
import Home from './Pages/Home'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <Home />
    </Provider>
  </React.StrictMode>
)