document.addEventListener('DOMContentLoaded', function() {
    // 获取相关DOM元素
    const downSection = document.querySelector('.down');
    const reminderBtn = document.querySelector('.btn_1');
    const warningBtn = document.querySelector('.btn_4');
    const overlay = document.querySelector('.overlay');

    // 效果1：点击reminder按钮显示down部分
    reminderBtn.addEventListener('click', function() {
        // 显示down部分
        downSection.style.display = 'block';
        // 禁用reminder按钮
        this.classList.add('disabled');
        });
    
    // 效果2：点击warning按钮显示覆盖层
    warningBtn.addEventListener('click', function() {
        overlay.style.display = 'flex'; // 显示覆盖层
    });

    // 点击任意区域退出覆盖层
    overlay.addEventListener('click', function(event) {
        // 如果点击的是覆盖层本身而不是内部元素，则隐藏覆盖层
        if (event.target === this) {
            this.style.display = 'none';
        }
    });
});