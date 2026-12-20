# GitHub Contribution & Attribution Diagnostics Tool
# Safely verifies commit eligibility without modifying history or creating commits.

param (
    [string]$RepoPath = "."
)

Write-Host "=====================================================" -ForegroundColor Cyan
Write-Host "       GitHub Contribution Pre-Flight Diagnostic     " -ForegroundColor Cyan
Write-Host "=====================================================" -ForegroundColor Cyan

Push-Location $RepoPath

try {
    # 1. Check Git Identity
    $userName = (git config user.name)
    $userEmail = (git config user.email)
    $localEmail = (git config --local user.email 2>$null)
    $globalEmail = (git config --global user.email 2>$null)

    Write-Host "`n[1] Git Identity Configuration:" -ForegroundColor Yellow
    Write-Host "  * Active user.name:  $userName"
    Write-Host "  * Active user.email: $userEmail"
    Write-Host "  * Local repo email:  $(if ($localEmail) { $localEmail } else { '(none - inheriting global)' })"
    Write-Host "  * Global email:      $globalEmail"

    if (-not $userEmail) {
        Write-Host "  [FAIL] user.email is not set! Commits will have no attribution." -ForegroundColor Red
    } else {
        Write-Host "  [OK] Git user.email is configured." -ForegroundColor Green
    }

    # 2. Check Remote & Branch
    $currentBranch = (git branch --show-current)
    $remoteUrl = (git remote get-url origin 2>$null)

    Write-Host "`n[2] Branch & Remote Configuration:" -ForegroundColor Yellow
    Write-Host "  * Current branch: $currentBranch"
    Write-Host "  * Remote origin:  $remoteUrl"

    # 3. Check Last Commit Metadata
    $lastCommit = git log -1 --format="%H|%an|%ae|%ad" --date=iso-strict
    if ($lastCommit) {
        $parts = $lastCommit.Split("|")
        $commitSha = $parts[0]
        $authorName = $parts[1]
        $authorEmail = $parts[2]
        $authorDate = $parts[3]

        Write-Host "`n[3] Latest Commit Attribution:" -ForegroundColor Yellow
        Write-Host "  * SHA:    $commitSha"
        Write-Host "  * Author: $authorName <$authorEmail>"
        Write-Host "  * Date:   $authorDate"

        if ($authorEmail -eq $userEmail) {
            Write-Host "  [OK] Commit author email matches active git config." -ForegroundColor Green
        } else {
            Write-Host "  [WARN] Commit author email ($authorEmail) differs from git config ($userEmail)." -ForegroundColor Yellow
        }
    }

    # 4. Check Remote Fork Status via GitHub API
    if ($remoteUrl -match "github\.com[/:]([^/]+)/([^/\.]+)") {
        $owner = $matches[1]
        $repo = $matches[2]
        $apiUrl = "https://api.github.com/repos/$owner/$repo"

        Write-Host "`n[4] GitHub Remote Repository Verification ($owner/$repo):" -ForegroundColor Yellow
        try {
            $repoInfo = Invoke-RestMethod -Uri $apiUrl -Headers @{ "User-Agent" = "PowerShell-Diagnostics" } -TimeoutSec 10
            
            Write-Host "  * Repository Type: $(if ($repoInfo.fork) { 'FORK' } else { 'STANDALONE' })"
            Write-Host "  * Default Branch:  $($repoInfo.default_branch)"
            Write-Host "  * Visibility:      $(if ($repoInfo.private) { 'Private' } else { 'Public' })"

            if ($repoInfo.fork) {
                Write-Host "`n  [CRITICAL WARNING - CONTRIBUTION GRAPH ELIGIBILITY]" -ForegroundColor Red
                Write-Host "  * This repository is a FORK of $($repoInfo.parent.full_name)." -ForegroundColor Red
                Write-Host "  * Per GitHub documentation, commits to a fork DO NOT count" -ForegroundColor Red
                Write-Host "    toward your contribution graph unless merged into upstream" -ForegroundColor Red
                Write-Host "    default branch via Pull Request, or repository is detached." -ForegroundColor Red
            } else {
                Write-Host "  [OK] Repository is standalone. Commits qualify for contribution graph." -ForegroundColor Green
            }

            if ($currentBranch -eq $repoInfo.default_branch) {
                Write-Host "  [OK] Commits are on default branch ($($repoInfo.default_branch))." -ForegroundColor Green
            } else {
                Write-Host "  [WARN] Current branch ($currentBranch) is not the remote default branch ($($repoInfo.default_branch))." -ForegroundColor Yellow
            }
        } catch {
            Write-Host "  [NOTICE] Could not query GitHub API (rate limit, private repo, or offline)." -ForegroundColor Gray
        }
    }

    Write-Host "`n=====================================================" -ForegroundColor Cyan
} finally {
    Pop-Location
}
