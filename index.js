document.addEventListener('DOMContentLoaded', function() {
    const animatedText = document.querySelector('.animated-text');
    const header = document.querySelector('header');
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        // 获取滚动位置
        const scrollPosition = window.scrollY;
        // 获取视口高度
        const windowHeight = window.innerHeight;
        
        // 计算动画进度 (0到1之间)
        let progress = Math.min(scrollPosition / (windowHeight / 3), 1);
        
        // 应用动画效果
        // 向上移动：从0到-100px
        const translateY = -100 * progress;
        
        // 放大：从1到2倍
        const scale = 1 + progress * 0.3;
        
        // 淡化：从1到0
        const opacity = 1 - progress;

        // 模糊：从0px到10px
        const blur = 10 * progress;

        // 应用变换
        animatedText.style.transform = `translate(-50%, calc(-50% + ${translateY}px)) scale(${scale})`;
        animatedText.style.opacity = opacity;
        
        // 应用模糊效果
        animatedText.style.filter = `blur(${blur}px)`;
        
        // 当文字完全消失后，将其隐藏
        if (opacity <= 0) {
            animatedText.style.visibility = 'hidden';
        } else {
            animatedText.style.visibility = 'visible';
        }
    });
});