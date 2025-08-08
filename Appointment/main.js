document.addEventListener('DOMContentLoaded', function() {
    // 获取相关DOM元素
    const calendarItems = document.querySelectorAll('.calender_item_picker');
    const downSection = document.querySelector('.down');
    const btn = document.querySelector('.btn');
    const overlay = document.querySelector('.overlay');

    // 获取所有时间标签
    const timeTags = document.querySelectorAll('.tag_2');
    
    // 效果1: 点击日期才显示down部分
    calendarItems.forEach(item => {
        item.addEventListener('click', function() {
            // 先移除所有日期的active类
            calendarItems.forEach(i => i.classList.remove('active'));
            // 给当前点击的日期添加active类
            this.classList.add('active');
            // 显示down部分
            downSection.style.display = 'block';
        });
    });

    // 点击时间标签时切换 active 状态
    timeTags.forEach(tag => {
        tag.addEventListener('click', function() {
            // 先移除所有标签的 active 类
            timeTags.forEach(t => t.classList.remove('active'));
            // 给当前点击的标签添加 active 类
            this.classList.add('active');
        });
    });
    
    // 添加按钮点击事件
    btn.addEventListener('click', function() {
        overlay.style.display = 'flex'; // 显示覆盖层
    });

    // 获取 overlay 中的 Yes 和 No 按钮
    const overlayOptions = document.querySelectorAll('.overlay .tag_2');
    
    // 为 Yes 和 No 添加点击事件
    overlayOptions.forEach(option => {
        option.addEventListener('click', function() {
            // 刷新页面
            location.reload();
        });
    });
});