import React, { memo } from 'react';

export default memo(function TaskItem({ task, onToggle }) {
  return <li>
    <span className={task.done ? 'done' : ''}>{task.title}</span>
    <button type="button" aria-pressed={task.done} onClick={() => onToggle(task.id)}>
      {task.done ? 'Aktifkan' : 'Selesai'}
    </button>
  </li>;
});
