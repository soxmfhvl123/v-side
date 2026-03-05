// V-SIDE Track Data based on local images
// We'll extract titles and artists from the filenames
const tracks = [
    { filename: "-30 for 30--SZA and Kendrick Lamar.png", ytId: "OSYMcQNxfSI", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/50/fa/17/50fa1760-8a36-5cef-93bf-aab5b5257b18/196871766913.jpg/600x600bb.jpg" },
    { filename: "-A Bar Song (Tipsy)--Shaboozey.png", ytId: "t7bQwwqW-Hc", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/76/88/da/7688da1f-220a-c26f-ec35-dd3bbd3091bd/197342663274_cover.jpg/600x600bb.jpg" },
    { filename: "-APT.--Rosé and Bruno Mars.png", ytId: "ekr2nIex040", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/2d/1a/7d/2d1a7d91-587e-0ceb-d434-327bd66d9e86/075679628312.jpg/600x600bb.jpg" },
    { filename: "-BMF--SZA.png", ytId: "8zV8aBRb8V8", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/50/fa/17/50fa1760-8a36-5cef-93bf-aab5b5257b18/196871766913.jpg/600x600bb.jpg" },
    { filename: "-Bed Chem--Sabrina Carpenter.png", ytId: "x8VkB8ap_FQ", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/f6/15/d0/f615d0ab-e0c4-575d-907e-1cc084642357/24UMGIM61704.rgb.jpg/600x600bb.jpg" },
    { filename: "-Birds of a Feather--Billie Eilish.png", ytId: "d5gf9dXbPi0", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg" },
    { filename: "-DTMF--Bad Bunny.png", ytId: "PGe4PUAaFBY", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/90/5e/7e/905e7ed5-a8fa-a8f3-cd06-0028fdf3afaa/199066342442.jpg/600x600bb.jpg" },
    { filename: "-Denial Is a River--Doechii.png", ytId: "EQ4HuIl_w94", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/5f/a3/e8/5fa3e8b9-9065-47af-63e1-f213d3074580/24UMGIM88644.rgb.jpg/600x600bb.jpg" },
    { filename: "-Die with a Smile--Lady Gaga and Bruno Mars.png", ytId: "kPa7bsKwL-c", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/11/ae/f2/11aef294-f57c-bab9-c9fc-529162984e62/24UMGIM85348.rgb.jpg/600x600bb.jpg" },
    { filename: "-Eoo--Bad Bunny.png", ytId: "rltG2qA_RnA", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/77/32/74/7732746d-25e5-baae-b921-bad4a07d87b1/19UMGIM55524.rgb.jpg/600x600bb.jpg" },
    { filename: "-Espresso--Sabrina Carpenter.png", ytId: "eVli-tstM5E", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/57/e8/7b/57e87ba0-5057-9bb9-c247-ce7dbe426e89/24UMGIM55213.rgb.jpg/600x600bb.jpg" },
    { filename: "-Golden--Huntrix- Ejae, Audrey Nuna and Rei Ami.png", ytId: "yebNIHKAC4A", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/600x600bb.jpg" },
    { filename: "-Hard Fought Hallelujah--Brandon Lake and Jelly Roll.png", ytId: "KcIMnHf3HyM", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/83/c4/40/83c440d3-094f-14cd-37a7-f5ae45ca9a57/196872845884.jpg/600x600bb.jpg" },
    { filename: "-I'm Gonna Love You--Cody Johnson and Carrie Underwood.png", ytId: "KZcfLVkaWiM", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/98/88/4b/98884ba1-fe25-76b8-211f-ebfb3d000fd5/093624838982.jpg/600x600bb.jpg" },
    { filename: "-Lose Control--Teddy Swims.png", ytId: "GZ3zL7kT6_c", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/36/19/66/36196640-1561-dc5e-c6bc-1e5f4befa583/093624856771.jpg/600x600bb.jpg" },
    { filename: "-Luther--Kendrick Lamar and SZA .png", ytId: "l0wJqJT3gh8", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/c2/cc/50c2cc95-3658-9417-0d4b-831abde44ba1/24UM1IM28978.rgb.jpg/600x600bb.jpg" },
    { filename: "-Manchild--Sabrina Carpenter.png", ytId: "GTLdJ-CM7TQ", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/ae/c6/58/aec6589c-f5cf-0d81-2727-bc8775e34049/25UMGIM76990.rgb.jpg/600x600bb.jpg" },
    { filename: "-Mutt--Leon Thomas.png", ytId: "f8X8v8F4qPI", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/72/6c/08/726c080d-d43e-8f7d-82bd-8b7b36d3d449/25UMGIM40985.rgb.jpg/600x600bb.jpg" },
    { filename: "-Nokia--Drake.png", ytId: "YAaIgrWtRYk", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/23/7c/a2/237ca270-9926-4b78-be81-410b6fc85f47/50291.jpg/600x600bb.jpg" },
    { filename: "-Not Like Us--Kendrick Lamar.png", ytId: "T6eK-2OQtew", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/31/3a/3f/313a3fbc-bb8f-80c7-b5a2-e226869a38cd/24UMGIM51924.rgb.jpg/600x600bb.jpg" },
    { filename: "-Ordinary--Alex Warren.png", ytId: "pceyEOt3zC0", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/46/78/fb/4678fb84-d19e-f11b-93ff-4dc17660bff8/075679619075.jpg/600x600bb.jpg" },
    { filename: "-Please Please Please--Sabrina Carpenter.png", ytId: "Pz4L3HML6l8", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c9/a3/e9/c9a3e987-3952-a6ac-7975-680f2033e660/25UMGIM10586.rgb.jpg/600x600bb.jpg" },
    { filename: "-Somebody Loves Me--PartyNextDoor.png", ytId: "ZYouVfCThXU", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music/da/e8/56/mzi.ptvoczcg.jpg/600x600bb.jpg" },
    { filename: "-Sports Car--Tate McRae.png", ytId: "s8kf-2_hSGk", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/51/8a/29/518a29f3-5915-662a-d861-663e6d0fbfe4/196872648911.jpg/600x600bb.jpg" },
    { filename: "-Squabble Up--Kendrick Lamar.png", ytId: "4_-ZYEnYKgo", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c4/ce/e1/c4cee119-5ceb-edba-2029-1355b3b6157a/d7848379-92e6-44cc-9982-3c56e806922d.jpg/600x600bb.jpg" },
    { filename: "-Stargazing--Myles Smith.png", ytId: "slKG0VL9Bis", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bf/c3/a5/bfc3a56d-a51b-69cb-cdfc-26ee63631cb8/196872051872.jpg/600x600bb.jpg" },
    { filename: "-TV Off--Kendrick Lamar featuring Lefty Gunplay.png", ytId: "8_e4lHJaBvg", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/28/14/54281424-eece-0935-299d-fdd2ab403f92/24UM1IM28978.rgb.jpg/600x600bb.jpg" },
    { filename: "-Timeless--The Weeknd and Playboi Carti.png", ytId: "16jA-6hiSUo", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/2d/dd/f7/2dddf721-a46d-439d-65df-b7ec60d9de7b/25UMGIM63126.rgb.jpg/600x600bb.jpg" },
    { filename: "-What I Want--Morgan Wallen featuring Tate McRae.png", ytId: "hNrwlzBeFN8", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1e/ef/26/1eef2600-29f4-5423-3052-26874afd2947/25UMGIM46050.rgb.jpg/600x600bb.jpg" },
    { filename: "-What It Sounds Like--Huntrix- Ejae, Audrey Nuna and Rei Ami.png", ytId: "LK0jCxxgcno", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/600x600bb.jpg" },
    { filename: "-Wildflower--Billie Eilish.png", ytId: "l08Zw-RY__Q", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg" },
    { filename: "Post Malone featuring Morgan Wallen.png", ytId: "11T6kF66dKY", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/84/df/b9/84dfb96b-27c8-4d40-4780-b65ff22790e4/24UMGIM50612.rgb.jpg/600x600bb.jpg" },
    { filename: "Soda Pop.png", ytId: "hAyPTJFgFEs", hoverImg: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/600x600bb.jpg" }
];

// Parse metadata from filename
function parseTrack(item, index) {
    let raw = item.filename.replace('.png', '');
    let title = "Unknown Title";
    let artist = "Unknown Artist";

    if (raw.startsWith('-')) {
        raw = raw.substring(1); // remove leading hyphen
    }

    const parts = raw.split('--');
    if (parts.length > 1) {
        title = parts[0].trim();
        artist = parts[1].trim();
    } else {
        // Fallback for names without '--'
        title = raw;
    }

    return {
        id: index + 1,
        title: title,
        artist: artist,
        image: `./assets/images/${encodeURIComponent(item.filename)}`,
        hoverImg: item.hoverImg || "",
        youtubeId: item.ytId || "dQw4w9WgXcQ", // fallback rickroll if no ID
        lyrics: `"${title}" — A visual interpretation of the soundscape.` // mock lyrics
    };
}

const parsedTracks = tracks.map(parseTrack);

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('posterGrid');
    const modal = document.getElementById('playerModal');
    const closeBtn = document.getElementById('closeModal');

    // Modal Elements
    const mPoster = document.getElementById('modalPoster');
    const mRank = document.getElementById('modalRank');
    const mTitle = document.getElementById('modalTitle');
    const mArtist = document.getElementById('modalArtist');
    const mLyrics = document.getElementById('modalLyrics');
    const mIframe = document.getElementById('youtubeIframe');

    // Render Grid
    parsedTracks.forEach(track => {
        const item = document.createElement('div');
        item.className = 'grid-item';

        item.innerHTML = `
            <img src="${track.image}" class="poster-img" alt="${track.title}" loading="lazy">
            <img src="${track.hoverImg || track.image}" class="hover-img" alt="${track.title} Cover">
            <span class="item-rank">#${String(track.id).padStart(2, '0')}</span>
            <div class="item-overlay">
                <h3 class="item-title">${track.title}</h3>
                <p class="item-artist">${track.artist}</p>
            </div>
        `;

        item.addEventListener('click', () => openModal(track));
        grid.appendChild(item);
    });

    // Modal Logic
    function openModal(track) {
        mPoster.src = track.image;
        mRank.textContent = `#${String(track.id).padStart(2, '0')}`;
        mTitle.textContent = track.title;
        mArtist.textContent = track.artist;
        mLyrics.textContent = track.lyrics;
        mIframe.src = `https://www.youtube.com/embed/${track.youtubeId}?autoplay=1`;

        modal.showModal();
        document.body.style.overflow = 'hidden'; // prevent background scrolling
    }

    function closeModal() {
        modal.close();
        mIframe.src = ''; // stop video
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on backdrop click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});
