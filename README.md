# Student Portal - Live Search Filter

A modern, responsive web application featuring a live search filter for student records with real-time UI updates.

## Features

✨ **Live Search Filtering**
- Search by student name or roll number in real-time
- Results update as you type
- Instant feedback with result count
- Support for partial matches

🎯 **User Experience**
- Clean, modern interface with gradient design
- Loading spinner for smooth transitions
- Highlighted search matches in results
- Clear button to reset search
- Responsive design for all devices

📱 **Responsive Design**
- Desktop-optimized layout
- Tablet-friendly interface
- Mobile-responsive design
- Optimized performance

📊 **Data Display**
- Professional table layout
- Student details: Roll Number, Name, Email, Phone, Department, GPA
- Hover effects for better interactivity
- 30 sample students in the database

## Files

1. **index.html** - Main HTML structure with semantic markup
2. **styles.css** - Professional styling with gradient backgrounds and animations
3. **script.js** - Dynamic search functionality and DOM manipulation
4. **README.md** - Documentation

## How to Use

1. Open `index.html` in a web browser
2. Type in the search box to filter students by:
   - **Student Name** (e.g., "student1", "student15")
   - **Roll Number** (e.g., "240003000", "240003015")
3. Results update instantly as you type
4. Click "Clear" to reset the search and show all students

## Technical Details

### Search Algorithm
- Case-insensitive search
- Matches both name and roll number fields
- Partial string matching supported
- Optimized for performance with 200ms debounce

### Highlighting
- Matched text is highlighted in the results
- Uses regex pattern matching with proper escaping
- Visual feedback with background and font styling

### Performance Features
- Efficient DOM updates
- Minimal re-renders
- Optimized event listeners
- Loading state for better UX

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Sample Data

The application includes 30 sample students with the following information:
- Roll Number (240003000-240003029)
- Name (student1-student30), Email, Phone
- Department (Computer Science, Electronics, Mechanical, Civil)
- GPA (ranges from 7.6 to 9.3)

## Customization

### Adding More Students
Edit the `studentsData` array in `script.js`:
```javascript
const studentsData = [
    { rollNumber: '240003030', name: 'student31', email: 'student31@college.edu', phone: '9876543240', department: 'Computer Science', gpa: '8.9' },
    // Add more students here
];
```

### Changing Styling
Modify colors and styles in `styles.css`. Key color scheme:
- Primary: `#667eea` (Purple)
- Secondary: `#764ba2` (Dark Purple)
- Background: `#f8f9fa` (Light Gray)

## Future Enhancements

- Export student data to CSV/Excel
- Advanced filtering (by department, GPA range)
- Student detail modal popup
- Sorting by columns
- Pagination for large datasets
- Backend API integration
- Student profile pictures
- Status indicators

## License

Open source for educational purposes.
