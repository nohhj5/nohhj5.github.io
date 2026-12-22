const posts = [
    {
    title: "[1] 지금까지의 활동 정리하기",
    date: "2026-11-30",
    category: "블로그/기술문서/리서치",
    file: "2026-11-30-activity-to-date.html"
    },

    {
    title: "[2] '나'에 대해 기록하기",
    date: "2026-11-30",
    category: "블로그/기술문서/리서치",
    file: "2026-11-30-about-me.html"
    },

    {
    title: "[3] IDS/IPS에 대해 알아보자",
    date: "2026-12-04",
    category: "블로그/기술문서/리서치",
    file: "2026-12-04-ids-ips.html"
    },

    {
    title: "[4] fuzzing과 fuzzer",
    date: "2026-12-22",
    category: "블로그/기술문서/리서치",
    file: "2026-12-22-fuzzing.html"
    }
];


const recentPosts = document.getElementById("recent-posts");

if (recentPosts) {
    posts.sort((a,b) => b.date.localeCompare(a.date));

    for (const post of posts) {
        const li = document.createElement("li");
        const a = document.createElement("a");

        a.href = "posts/" + post.file;
        a.textContent = post.title;

        li.appendChild(a);
        recentPosts.appendChild(li);
    }
}

const categoryPosts = document.getElementById("category-posts");

if (categoryPosts) {
    const category = categoryPosts.dataset.category;

    const filteredPosts = posts.filter (
        post => post.category === category
    );

    filteredPosts.sort((a, b) => b.date.localeCompare(a.date));

    for (const post of filteredPosts) {
        const li = document.createElement("li");
        const a = document.createElement("a");

        a.href = "../posts/" + post.file;
        a.textContent = post.title;

        li.appendChild(a);
        categoryPosts.appendChild(li);
    }

    if (filteredPosts.length == 0) {
        categoryPosts.textContent = "아직 게시글이 없습니다.";
    }
}
