/** @jsxImportSource preact */

export const MessagesPage = () => (
    <div className="messages-layout">
        <aside className="conversations-list">
            {Array.from({ length: 5 }).map((_, i) => (
                 <div className={`conversation-item ${i === 0 ? 'active' : ''}`} key={i}>
                    <div className="avatar"></div>
                    <div className="conversation-details">
                        <div className="conversation-header">
                            <strong>{i === 0 ? 'Jane Doe' : 'John Smith'}</strong>
                            <span>10:42 AM</span>
                        </div>
                        <p>This is a preview of the last message...</p>
                    </div>
                </div>
            ))}
        </aside>
        <main className="chat-window">
            <div className="chat-header">
                <h3>Chat with Jane Doe</h3>
            </div>
            <div className="message-area">
                <div className="message received">
                    <p>Hey! I saw your deck, very impressive. Let's schedule a call.</p>
                    <span>10:40 AM</span>
                </div>
                <div className="message sent">
                    <p>Thank you! Absolutely. How does tomorrow at 2 PM work for you?</p>
                    <span>10:42 AM</span>
                </div>
            </div>
            <div className="chat-input-area">
                <input type="text" placeholder="Type a message..." />
                <button className="btn-primary">Send</button>
            </div>
        </main>
    </div>
);
