# Quản lý sản phẩm với React và Cloudinary

Ứng dụng quản lý sản phẩm đơn giản với khả năng tải lên hình ảnh lên Cloudinary.

## Tính năng chính

- Thêm sản phẩm mới với hình ảnh
- Xem danh sách sản phẩm
- Xóa sản phẩm
- Tự động lưu trữ dữ liệu sản phẩm vào localStorage
- Giao diện đẹp mắt và thân thiện với người dùng
- Hỗ trợ responsive

## Yêu cầu hệ thống

- Node.js 16.14.0 hoặc cao hơn
- npm hoặc yarn
- Tài khoản Cloudinary (miễn phí)

## Cài đặt

1. Clone dự án:
   ```bash
   git clone [đường-dẫn-đến-repo]
   cd [tên-thư-mục-dự-án]
   ```

2. Cài đặt các phụ thuộc:
   ```bash
   npm install
   ```

3. Tạo file `.env` trong thư mục gốc và thêm các biến môi trường sau:
   ```
   VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
   VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
   ```

   Lưu ý: Thay `your_cloud_name` và `your_upload_preset` bằng thông tin tài khoản Cloudinary của bạn.

4. Chạy ứng dụng ở chế độ phát triển:
   ```bash
   npm run dev
   ```

5. Mở trình duyệt và truy cập: [http://localhost:5173](http://localhost:5173)

## Cấu trúc thư mục

```
src/
  ├── components/
  │   ├── ProductForm.tsx    # Form thêm/sửa sản phẩm
  │   ├── ProductList.tsx    # Danh sách sản phẩm
  │   └── CloudinaryUploadWidget.tsx  # Component tải lên ảnh
  ├── App.tsx               # Component chính
  ├── main.tsx              # Điểm vào ứng dụng
  └── index.css             # Kiểu toàn cục
```

## Cách sử dụng

1. **Thêm sản phẩm mới**:
   - Nhập thông tin sản phẩm (tên, giá, mô tả)
   - Chọn hoặc kéo thả hình ảnh vào khu vực tải lên
   - Nhấn "Thêm sản phẩm"

2. **Xem sản phẩm**:
   - Danh sách sản phẩm sẽ hiển thị dưới dạng lưới
   - Mỗi sản phẩm hiển thị hình ảnh, tên, giá và mô tả

3. **Xóa sản phẩm**:
   - Nhấn nút "Xóa sản phẩm" dưới mỗi sản phẩm
   - Xác nhận khi được hỏi

## Công nghệ sử dụng

- React 18
- TypeScript
- Vite
- Cloudinary (để lưu trữ hình ảnh)
- Tailwind CSS (đã được tích hợp sẵn)

## Tùy chỉnh

Bạn có thể tùy chỉnh giao diện bằng cách chỉnh sửa các file trong thư mục `src`:

- `src/index.css` - Các kiểu toàn cục và tùy chỉnh
- Các component trong thư mục `src/components`

## Triển khai

Để triển khai ứng dụng lên production, bạn có thể sử dụng:

```bash
npm run build
```

Sau đó, tải lên thư mục `dist` lên bất kỳ dịch vụ hosting tĩnh nào như Vercel, Netlify, hoặc GitHub Pages.

## Giấy phép

MIT
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
