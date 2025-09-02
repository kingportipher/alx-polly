'use client';

import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useState } from 'react';

interface Poll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: number }[];
}

const mockPolls: Poll[] = [
  {
    id: '1',
    question: 'What is your favorite color?',
    options: [
      { id: '1a', text: 'Red', votes: 12 },
      { id: '1b', text: 'Blue', votes: 25 },
      { id: '1c', text: 'Green', votes: 8 },
      { id: '1d', text: 'Yellow', votes: 5 },
    ],
  },
  {
    id: '2',
    question: 'Best programming language?',
    options: [
      { id: '2a', text: 'JavaScript', votes: 40 },
      { id: '2b', text: 'Python', votes: 35 },
      { id: '2c', text: 'Java', votes: 15 },
      { id: '2d', text: 'C++', votes: 10 },
      { id: '2e', text: 'Rust', votes: 8 },
    ],
  },
  {
    id: '3',
    question: 'Should pineapple go on pizza?',
    options: [
      { id: '3a', text: 'Yes', votes: 30 },
      { id: '3b', text: 'No', votes: 70 },
    ],
  },
];

export default function PollDetailsPage() {
  const params = useParams();
  const pollId = params.id as string;
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false); // Simulate if user has already voted

  const poll = mockPolls.find((p) => p.id === pollId);

  if (!poll) {
    return (
      <main className="flex min-h-screen items-center justify-center p-4">
        <Card>
          <CardHeader>
            <CardTitle>Poll Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <p>The poll you are looking for does not exist.</p>
          </CardContent>
        </Card>
      </main>
    );
  }

  const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);

  const handleVote = () => {
    if (selectedOption) {
      // In a real application, you would send this vote to your backend
      console.log(`Voting for poll ${poll.id}, option ${selectedOption}`);
      alert(`Voted for option: ${selectedOption}`);
      setHasVoted(true); // Simulate a successful vote
      // Ideally, you would refetch poll data or update state to show new results
    } else {
      alert('Please select an option to vote.');
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">{poll.question}</CardTitle>
          <CardDescription className="text-center">Total Votes: {totalVotes}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!hasVoted ? (
            <RadioGroup onValueChange={setSelectedOption} value={selectedOption || ''}>
              {poll.options.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.id} id={`option-${option.id}`} />
                  <Label htmlFor={`option-${option.id}`}>{option.text}</Label>
                </div>
              ))}
            </RadioGroup>
          ) : (
            <div className="space-y-3">
              {poll.options.map((option) => (
                <div key={option.id} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{option.text}</span>
                    <span>{option.votes} votes ({(option.votes / totalVotes * 100).toFixed(1)}%)</span>
                  </div>
                  <Progress value={(option.votes / totalVotes) * 100} className="h-2" />
                </div>
              ))}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-center">
          {!hasVoted && (
            <Button onClick={handleVote} className="w-full">
              Vote
            </Button>
          )}
          {hasVoted && (
            <p className="text-sm text-muted-foreground">You have already voted in this poll.</p>
          )}
        </CardFooter>
      </Card>
    </main>
  );
}