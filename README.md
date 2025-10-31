# SQL Learning Platform

An interactive SQL learning platform designed for students, featuring a modern three-panel interface: lesson content, code editor, and query results.

## Features

- **Interactive SQL Editor**: Syntax highlighting, auto-completion, and error detection
- **Real-time Query Execution**: Built-in SQLite database with sample data
- **Progressive Lessons**: 6 structured lessons covering SQL fundamentals
- **SCORM 1.2 Compliance**: Ready for Blackboard and other LMS integration
- **Responsive Design**: Works on desktop and mobile devices
- **Progress Tracking**: Automatic lesson completion and scoring

## Course Content

1. **Why Learn SQL?** - Introduction to databases and SQL
2. **SELECT Statement** - Basic data retrieval
3. **WHERE Clause** - Filtering data with conditions
4. **ORDER BY** - Sorting query results
5. **GROUP BY** - Aggregating data
6. **JOIN Tables** - Combining data from multiple tables

## File Structure

```
sql-lessons/
├── index.html          # Main application interface
├── styles.css          # Styling and layout
├── script.js           # Main application logic
├── scorm-package.js    # SCORM 1.2 API implementation
└── README.md           # This file
```

## Setup and Deployment

### Local Development

1. Clone or download the project files
2. Open `index.html` in a web browser
3. The application will run locally with all features

### Web Server Deployment

1. Upload all files to your web server
2. Ensure the server supports HTTPS (required for SQL.js)
3. Access via web browser

### SCORM Package for Blackboard

To create a SCORM package for Blackboard:

1. **Create SCORM Package Structure**:
   ```
   scorm-package/
   ├── imsmanifest.xml
   ├── index.html
   ├── styles.css
   ├── scorm-package.js
   └── js/
       ├── app.js
       ├── db.js
       ├── lessonEngine.js
       └── lessons.js
   └── assets/
   ```

2. **Create imsmanifest.xml**:
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <manifest identifier="SQL_COURSE_001" version="1.0"
             xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
             xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
             xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
             xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                                 http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd
                                 http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
     <metadata>
       <schema>ADL SCORM</schema>
       <schemaversion>1.2</schemaversion>
       <adlcp:location>metadata.xml</adlcp:location>
     </metadata>
     <organizations default="SQL_COURSE_ORG">
       <organization identifier="SQL_COURSE_ORG">
         <title>SQL Learning Course</title>
         <item identifier="SQL_LESSON_001" identifierref="SQL_LESSON_REF">
           <title>SQL Fundamentals</title>
           <adlcp:masteryscore>80</adlcp:masteryscore>
         </item>
       </organization>
     </organizations>
     <resources>
       <resource identifier="SQL_LESSON_REF" type="webcontent" adlcp:scormtype="sco" href="index.html">
         <file href="index.html"/>
         <file href="styles.css"/>
         <file href="scorm-package.js"/>
         <file href="js/app.js"/>
         <file href="js/db.js"/>
         <file href="js/lessonEngine.js"/>
         <file href="js/lessons.js"/>
         <file href="js/ui.js"/>
       </resource>
     </resources>
   </manifest>
   ```

3. **Create metadata.xml**:
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <lom xmlns="http://www.imsglobal.org/xsd/imsmd_rootv1p2p1"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd">
     <general>
       <identifier>
         <catalog>SQL_COURSE</catalog>
         <entry>SQL_COURSE_001</entry>
       </identifier>
       <title>
         <string>SQL Learning Platform</string>
       </title>
       <description>
         <string>Interactive SQL learning course for  students</string>
       </description>
     </general>
     <technical>
       <format>text/html</format>
       <location>index.html</location>
     </technical>
   </lom>
   ```

4. **Package as ZIP**: Create a ZIP file containing all files
5. **Upload to Blackboard**: Import the SCORM package through Blackboard's content management

## SCORM Integration Features

- **Progress Tracking**: Automatically tracks lesson completion
- **Scoring**: Calculates score based on completed lessons (80%+ = pass)
- **Completion Status**: Reports completion to LMS
- **Student Data**: Saves progress for resuming sessions
- **Error Handling**: Graceful fallback when SCORM API unavailable

## Technical Requirements

- Modern web browser with JavaScript enabled
- HTTPS connection (required for SQL.js)
- No server-side requirements for basic functionality

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Customization

### Adding New Lessons

1. Add lesson data to the `lessons` array in `script.js`
2. Create corresponding content in the `getLessonXContent()` methods
3. Update the `totalLessons` count

### Modifying Database

1. Edit the `createSampleData()` method in `script.js`
2. Add new tables and sample data as needed
3. Update lesson queries accordingly

### Styling Changes

1. Modify `styles.css` for visual customization
2. Update color scheme, fonts, and layout as needed
3. Ensure responsive design is maintained

## Troubleshooting

### Common Issues

1. **SQL.js not loading**: Ensure HTTPS connection
2. **SCORM not working**: Check LMS compatibility and API availability
3. **Database errors**: Verify SQL syntax in sample data
4. **Layout issues**: Check CSS for responsive design problems

### Debug Mode

Enable console logging by opening browser developer tools to see:
- SCORM API status
- Database initialization
- Lesson progress tracking
- Error messages

## Support

For technical support or customization requests, refer to the code comments and console logs for debugging information.

## License

This project is designed for educational use in high school environments. Modify and distribute as needed for your institution.
