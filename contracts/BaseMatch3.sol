// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract BaseMatch3 {
    mapping(address => uint256) public lastCheckIn;
    mapping(address => mapping(uint256 => uint256)) public highScores;

    event CheckedIn(address indexed user, uint256 timestamp);
    event ScoreSubmitted(address indexed user, uint256 indexed level, uint256 score);

    function checkIn() public {
        lastCheckIn[msg.sender] = block.timestamp;
        emit CheckedIn(msg.sender, block.timestamp);
    }

    function submitScore(uint256 level, uint256 score) public {
        if (score > highScores[msg.sender][level]) {
            highScores[msg.sender][level] = score;
        }
        emit ScoreSubmitted(msg.sender, level, score);
    }
}
