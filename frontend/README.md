# React Frontend - Student Management System

A modern React frontend for managing students with CRUD operations. Built to connect with the Spring Boot backend running on `http://localhost:8080`.

## 🎯 Features

- ✅ View all students in a responsive table
- ✅ Add new students with form validation
- ✅ Edit existing student information
- ✅ Delete students with confirmation
- ✅ Real-time form validation with error messages
- ✅ Success/error notifications
- ✅ Fully responsive design (mobile, tablet, desktop)

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html                  # HTML template
├── src/
│   ├── components/
│   │   ├── StudentForm.js         # Add/Edit form component
│   │   ├── StudentForm.css        # Form styling
│   │   ├── StudentList.js         # Students table component
│   │   └── StudentList.css        # Table styling
│   ├── services/
│   │   └── api.js                 # API configuration & calls
│   ├── App.js                     # Main component
│   ├── App.css                    # App styling
│   ├── index.js                   # React entry point
│   └── index.css                  # Global styles
├── package.json                   # Dependencies
└── README.md                      # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm
- Spring Boot backend running on `http://localhost:8080`

### Installation & Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Ensure backend is running**
   ```bash
   # In another terminal, from mid-termproject root
   mvn spring-boot:run
   ```

4. **Start development server**
   ```bash
   npm start
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📊 Student Data Structure

The application works with the following student fields:

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "course": "Computer Science"
}
```

## 🔌 API Endpoints

The frontend connects to these backend endpoints:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/students` | Fetch all students |
| GET | `/students/{id}` | Fetch single student |
| POST | `/students` | Create new student |
| PUT | `/students/{id}` | Update student |
| DELETE | `/students/{id}` | Delete student |

**Base URL:** `http://localhost:8080`

## ✨ Technology Stack

- **React 18.2.0** - UI framework
- **Axios 1.6.0** - HTTP client
- **CSS3** - Styling (no frameworks)
- **JavaScript ES6+** - Programming language

## 📝 Form Validation

The form includes validation for:
- **Name** - Required, non-empty
- **Email** - Required, valid email format
- **Course** - Required, non-empty

## 🎨 Styling

- Clean, modern UI
- Gradient header (blue theme)
- Responsive table layout
- Color-coded action buttons:
  - Green "Edit" button
  - Red "Delete" button
  - Blue "Add Student" button
- Mobile-first responsive design
- Smooth animations and transitions

## 🛠️ Available Scripts

```bash
# Start development server (hot reload)
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers

## 📱 Responsive Design

- **Desktop (1200px+)** - 2-column form layout
- **Tablet (768px-1199px)** - 2-column form layout
- **Mobile (<768px)** - Single column, full-width buttons

## 🔒 Security Features

- Input validation on client-side
- XSS protection (React default)
- Error message safety
- CORS support enabled

## 📚 Component Details

### App.js
Main component managing:
- Student list state
- Form visibility
- API calls
- Success/error messages

### StudentForm.js
Form component for:
- Adding new students
- Editing existing students
- Client-side validation
- Error display

### StudentList.js
Table component for:
- Displaying all students
- Edit/Delete buttons
- Loading and error states
- Empty data message

### services/api.js
API service providing:
- Axios configuration
- CRUD operations
- Error handling

## 🚢 Deployment

Build for production:
```bash
npm run build
```

The `/build` directory contains the optimized production files ready for deployment.

## 📖 Documentation

For more detailed information, refer to:
- README.md - This file
- Backend documentation in the parent `mid-termproject`

## 🐛 Troubleshooting

### Backend Connection Error
Make sure:
1. Backend is running on `http://localhost:8080`
2. CORS is enabled in Spring Boot controller
3. All endpoints are implemented correctly

### Port 3000 Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installing
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 💡 Development Tips

- Use browser DevTools (F12) to debug
- React DevTools extension helpful for state inspection
- Check console for API and validation errors
- Hot reload auto-refreshes on code changes

## 📞 Support

For issues or questions:
1. Check the browser console (F12)
2. Verify backend is running and accessible
3. Check that form validation errors display correctly
4. Test endpoints manually in Postman or browser

---

**Ready to use!** Follow the Quick Start section to get your Student Management System running.
