Prompt  
branches are like separate workspace in git repository.  
if this understanding is right,  then help me create a new branch / or a separate workspace in the same repo.  
this separate workspace should contain no previous commits, it should be empty  

Yes, your understanding is exactly right! Branches act like isolated workspaces where you can change code without affecting the main project.
To create a completely empty workspace with no history or previous commits, you need to create what Git calls an orphan branch. [4, 5, 6] 
Here is how to do it step-by-step:
## 1. Create the Empty Branch
Run this command in your terminal. Replace my-empty-branch with your preferred workspace name:

```
git checkout --orphan my-empty-branch
```

Note: This creates the branch and switches you into it immediately.
## 2. Clear the Workspace
Even though the branch has no history, Git automatically copies your existing files into the working directory. You must remove them to start completely fresh:

```
git rm -rf .
git clean -fd
```

Warning: This only clears the staging area for this new branch. Your files on your main branch are completely safe.
## 3. Save Your First Change
An orphan branch does not officially exist until you make your very first commit. Create a new file and commit it

*for Windows*
```
echo "# New Workspace" > README.md
```
*for ubuntu*
```
touch README.md
```
```
git add README.md
git commit -m "empty branch with only README file"
```

## 4. Push to the Cloud (Optional)
If you use GitHub

```
git push origin my-empty-branch
```

