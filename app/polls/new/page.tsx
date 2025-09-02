import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { X } from 'lucide-react'; // For the remove option icon

const NewPollPage = () => {
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']); // Start with two empty options

  const handleAddOption = () => {
    setPollOptions([...pollOptions, '']);
  };

  const handleRemoveOption = (index: number) => {
    const newOptions = pollOptions.filter((_, i) => i !== index);
    setPollOptions(newOptions);
  };

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = pollOptions.map((option, i) => (i === index ? value : option));
    setPollOptions(newOptions);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const filteredOptions = pollOptions.filter(option => option.trim() !== '');

    if (!pollQuestion.trim()) {
      alert('Please enter a poll question.');
      return;
    }
    if (filteredOptions.length < 2) {
      alert('Please provide at least two poll options.');
      return;
    }

    const newPoll = {
      question: pollQuestion.trim(),
      options: filteredOptions,
    };

    console.log('New Poll Data:', newPoll);
    alert('Poll created successfully! Check the console for data.');

    setPollQuestion('');
    setPollOptions(['', '']);
  };

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-center">Create New Poll</CardTitle>
          <CardDescription className="text-center">Enter your poll question and options.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="poll-question">Poll Question</Label>
              <Input
                id="poll-question"
                placeholder="e.g., Which is your favorite programming language?"
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <Label>Poll Options</Label>
              {pollOptions.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Input
                    placeholder={`Option ${index + 1}`}
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                  />
                  {pollOptions.length > 2 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveOption(index)}
                      title="Remove option"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" variant="outline" onClick={handleAddOption} className="w-full">
                Add Option
              </Button>
            </div>

            <Button type="submit" className="w-full">
              Create Poll
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};

export default NewPollPage;