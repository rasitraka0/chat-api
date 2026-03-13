CREATE TABLE Users (
    id SERIAL PRIMARY KEY, 
    name VARCHAR(50) NOT NULL, 
    email VARCHAR(100) UNIQUE NOT NULL, 
    password VARCHAR(255) NOT NULL
)
// add a value to the users table 
INSERT INTO Users(name, email, password)
VALUES(name, email, password)


CREATE TABLE Conversation(
	id SERIAL PRIMARY KEY, 
	create_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)
// add a value to the Conversion table 
INSERT INTO conversation DEFAULT VALUES RETURNING id



CREATE TABLE Conversation_participants(
	user_id INT REFERENCES Users(id) ON DELETE CASCADE, 
	conversation_id INT REFERENCES Conversation(id) ON DELETE CASCADE, 
	PRIMARY KEY(user_id, conversation_id)
)
INSERT INTO Conversation_participants(user_id, conversation_id)
VALUES(user_id, conversation_id)


CREATE TABLE Message(
 id SERIAL PRIMARY KEY, 
 conversation_id INT REFERENCES Conversation(id) ON DELETE CASCADE, 
 sender_id INT REFERENCES Users(id) ON DELETE CASCADE, 
 content TEXT NOT NULL , 
 create_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
)
INSERT INTO Message(conversation_id, sender_id, content)
VALUES (conversation_id, sender_id, content)