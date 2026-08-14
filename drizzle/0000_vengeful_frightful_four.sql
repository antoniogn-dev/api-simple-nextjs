CREATE TABLE `player` (
	`id` varchar(36) NOT NULL,
	`name` varchar(255) NOT NULL,
	`age` int,
	`created_at` timestamp DEFAULT (now()),
	CONSTRAINT `player_id` PRIMARY KEY(`id`)
);
