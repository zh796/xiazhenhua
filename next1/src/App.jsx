import React, { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Header from "./components/Header";
import CourseList from "./components/CourseList";
import LearnedCourses from "./components/LearnedCourses";
import Footer from "./components/Footer";
import useLocalStorage from "./hooks/useLocalStorage";
import useDebounce from "./hooks/useDebounce";


function App() {
  // 课程列表持久化
  const [courses, setCourses] = useLocalStorage("courses", [
    { id: 1, title: "React 基础", desc: "学习 React 基础语法", learned: false },
    { id: 2, title: "React Hooks", desc: "掌握常用 Hooks 用法", learned: false }
  ]);
  const [newCourse, setNewCourse] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const inputRef = useRef(null);
  const [showLearned, setShowLearned] = useState(false);

  // 新增课程后输入框自动聚焦
  useEffect(() => {
    inputRef.current && inputRef.current.focus();
  }, [courses]);

  // 课程筛选（useMemo 缓存）
  const filteredCourses = useMemo(() => {
    return courses.filter(course =>
      !course.learned && course.title.includes(debouncedSearch)
    );
  }, [courses, debouncedSearch]);

  const learnedCourses = useMemo(() => {
    return courses.filter(course => course.learned && course.title.includes(debouncedSearch));
  }, [courses, debouncedSearch]);

  // 事件函数 useCallback 优化
  const handleLearn = useCallback((title, id) => {
    setCourses(courses.map(course => course.id === id ? { ...course, learned: true } : course));
    alert(`已完成学习 ${title}`);
  }, [courses, setCourses]);

  const handleAddCourse = useCallback(() => {
    if (!newCourse.trim()) {
      alert("课程名称不能为空！");
      return;
    }
    setCourses([
      ...courses,
      {
        id: Date.now(),
        title: newCourse,
        desc: newDesc.trim() ? newDesc : "暂无简介",
        learned: false
      }
    ]);
    setNewCourse("");
    setNewDesc("");
  }, [newCourse, newDesc, courses, setCourses]);

  const handleDeleteCourse = useCallback((id) => {
    setCourses(courses.filter(course => course.id !== id));
  }, [courses, setCourses]);

  return (
    <div className="app">
      <Header title="React 课程实验页面" />
      <div className="add-box">
        <input
          ref={inputRef}
          type="text"
          placeholder="请输入课程名称"
          value={newCourse}
          onChange={e => setNewCourse(e.target.value)}
          style={{ flex: 2 }}
        />
        <input
          type="text"
          placeholder="请输入课程简介（可选）"
          value={newDesc}
          onChange={e => setNewDesc(e.target.value)}
          style={{ flex: 3 }}
        />
        <button onClick={handleAddCourse} style={{ flex: 1 }}>添加课程</button>
        <input
          style={{ marginLeft: 20, flex: 2 }}
          type="text"
          placeholder="搜索课程"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <div style={{ marginBottom: 10 }}>
        <button onClick={() => setShowLearned(false)} style={{marginRight: 10, background: showLearned ? '#eee' : '#1976d2', color: showLearned ? '#333' : '#fff'}}>待学习课程</button>
        <button onClick={() => setShowLearned(true)} style={{background: showLearned ? '#1976d2' : '#eee', color: showLearned ? '#fff' : '#333'}}>已学习课程</button>
      </div>
      <div style={{ marginBottom: 10 }}>课程总数：{showLearned ? learnedCourses.length : filteredCourses.length}</div>
      {showLearned ? (
        <LearnedCourses courses={learnedCourses} />
      ) : (
        <CourseList
          courses={filteredCourses}
          onLearn={handleLearn}
          onDelete={handleDeleteCourse}
        />
      )}
      <Footer />
    </div>
  );
}

export default App;
