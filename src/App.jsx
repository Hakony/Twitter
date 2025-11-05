import { Sidebar } from "./components/Sidebar"
import { TwitterForm } from "./components/TwitterForm"
import { Tweet } from "./components/Tweet"
import { v4 } from "uuid"
import { getAvatar, getRandomImage } from "./utils/generateImages"
import { useState, useEffect } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faSearch } from "@fortawesome/free-solid-svg-icons"
import { FollowItem } from "./components/FollowItem"
import { TrendItem } from "./components/TrendItem"


function App() {
  const [tweets, setTweets] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      addNewRandomTweets()
    }, 5000);
    return () => clearInterval(interval)
  }, [])

  const addNewRandomTweets = () => {
    const randomTweets = [
      'Just had an amazing day at the beach! #sunnydays',
      'Learning React is so much fun! #webdevelopment',
      'Can’t wait for the new season of my favorite show! #excited',
      'Just cooked a delicious meal! #foodie',
      'Exploring the great outdoors! #adventure',
      'Reading a fascinating book on history. #bookworm',
      'Working on a new project, stay tuned! #hustle',
      'Enjoying some quality time with family. #blessed',
      'Just finished a great workout! #fitnessgoals',
      'Listening to some awesome music right now. #nowplaying'
    ]
    const randomTweet =
      randomTweets[Math.floor(Math.random() * randomTweets.length)]

    addNewTweet(randomTweet, Math.random() > 0.7)
  }

  const addNewTweet = (content, includeImage = false) => {
    const newTweet = {
      id: v4(),
      name: "User",
      username: `user${Math.floor(Math.random() * 1000)}`,
      avatar: getAvatar(`user${Math.floor(Math.random() * 1000)}@email.com`),
      content,
      time: new Date().toLocaleString([], {
        hour: '2-digit',
        minute: '2-digit'
      }),
      image: includeImage ? getRandomImage() : null,
      likes: 0,
      retweets: 0,
      comments: 0
    }
    setTweets((prevTweets) => [newTweet, ...prevTweets])
  }

  return (
    <div className="flex mx-auto max-w-7xl">
      <Sidebar />
      <main className="grow border-l border-r border-gray-700 max-w-xl">
        <header className="sticky top-0 z-10 bg-twitter-background bg-opacity-80 backdrop-blur-sm">
          <h2 className="px-4 py-3 text-xl font-bold">For you</h2>
        </header>
        <TwitterForm onTweet={(content) => addNewTweet(content, Math.random() > 0.6)} />
        <div>
          {tweets.map(tweet => (
            <Tweet key={tweet.id} tweet={tweet} />
          ))}
        </div>
      </main>
      <aside className="hidden xl:block w-80 px-4">
        <div className="sticky top-0 pt-2">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute top-3 left-3 text-gray-500" />
            <input placeholder="Search Twitter" className="w-full bg-gray-800 text-white rounded-full outline-none py-2 pl-10 pr-4" />
          </div>

          <div className="bg-gray-800 rounded-xl mt-4 p-4">
            <h2 className="font-bold text-xl mb-4">Subscribe to Premium</h2>
            <p className="text-gray-500 mb-4 ">Subscribe to unlock new features and if eligible, receive a share of ads revenue.</p>
            <button className="bg-twitter-blue text-white font-bold py-2 px-4 rounded-full hover:bg-blue-600 transition duration-200">Subscribe</button>
          </div>
          <div className="bg-gray-800 rounded-xl mt-4 p-4">
            <h2 className="font-bold text-xl mb-4">Whats happening</h2>
            <TrendItem category="GOSSIP • NEWS" name="RJ em chamas" tweetCount="950" />
            <TrendItem category="MUSIC • LIVE" name="Bring me the Horizon" tweetCount="2.045" />
            <TrendItem category="Game • LIVE" name="GTA VI" tweetCount="1.644" />
            <TrendItem category="SLS • LIVE" name="Street League" tweetCount="3,102" />
            <TrendItem category="MUSIC • Concert" name="Billie Eilish" tweetCount="5,722" />
          </div>
          <div className="bg-gray-800 rounded-xl mt-4 p-4">
            <h2 className="font-bold text-xl mb-4">Who to follow</h2>
            <FollowItem id="chino" name="Chino Moreno" username="chinomoreno" />
            <FollowItem id="justin" name="Justin Bieber" username="lilbieber" />
          </div>
        </div>
      </aside>
    </div>
  )
}

export default App
